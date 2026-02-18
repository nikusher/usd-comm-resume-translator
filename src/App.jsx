import { useState, useRef, useEffect } from "react";

// ── PRE-BUILT SKILL MAPPINGS ──
// Each course has bullets keyed by career field. "all" bullets apply to every field.
const SKILL_MAP = {
  "COMM 100": {
    all: [
      "Analyzed verbal, nonverbal, and mediated communication across interpersonal, group, and organizational contexts",
      "Evaluated the influence of culture and power dynamics on audience perception and message reception",
    ],
    comms: ["Applied foundational communication theory to craft audience-appropriate messaging across multiple channels"],
    pr: ["Assessed how perception and persuasion shape public discourse and stakeholder engagement"],
    marketing: ["Identified how persuasion and perception principles drive consumer behavior and brand messaging"],
    events: ["Practiced group communication strategies for coordinating collaborative projects and team-based deliverables"],
    nonprofit: ["Examined how culture and power influence community engagement and organizational outreach"],
    journalism: ["Developed media literacy skills to critically evaluate public discourse and information sources"],
  },
  "COMM 101": {
    all: [
      "Built foundational competencies in interpersonal, group, organizational, and public communication",
      "Practiced active listening, nonverbal decoding, and persuasive speaking in structured settings",
    ],
    comms: ["Developed audience-aware messaging strategies across interpersonal and organizational contexts"],
    pr: ["Applied principles of perception management and persuasion to public-facing communication"],
    marketing: ["Leveraged understanding of persuasion and audience psychology to strengthen promotional messaging"],
    events: ["Practiced group facilitation and organizational communication to coordinate team deliverables"],
    nonprofit: ["Applied interpersonal communication skills to build rapport with diverse community stakeholders"],
    journalism: ["Strengthened oral communication and interviewing foundations used in news gathering"],
  },
  "COMM 103": {
    all: [
      "Designed and delivered persuasive public presentations on political, cultural, and social issues",
      "Applied audience analysis techniques to tailor message framing, structure, and delivery",
    ],
    comms: ["Delivered polished presentations to diverse audiences using evidence-based rhetorical strategies"],
    pr: ["Crafted and delivered public-facing remarks adaptable to media briefings and stakeholder events"],
    marketing: ["Presented strategic recommendations and campaign pitches using audience-centered delivery techniques"],
    events: ["Led public-facing presentations and managed live speaking engagements for group audiences"],
    nonprofit: ["Communicated organizational mission and impact to donors, board members, and community groups"],
    journalism: ["Practiced clear, concise oral communication skills essential for broadcast and on-camera reporting"],
  },
  "COMM 130": {
    all: [
      "Analyzed the structure, history, and evolution of print, broadcast, digital, and social media platforms",
      "Developed critical media literacy skills to evaluate media content, ownership, and audience impact",
    ],
    comms: ["Assessed how shifting media landscapes affect message distribution and audience engagement strategies"],
    pr: ["Evaluated media ecosystems across print, broadcast, and digital channels to inform earned media strategy"],
    marketing: ["Mapped media consumption patterns across platforms to identify optimal channels for brand messaging"],
    events: ["Analyzed how media coverage amplifies event visibility and shapes public perception of live experiences"],
    nonprofit: ["Assessed media platforms and consumption habits to strengthen community outreach and awareness campaigns"],
    journalism: ["Traced the evolution of news media from print to digital, analyzing implications for modern reporting"],
  },
  "COMM 200": {
    all: [
      "Evaluated qualitative, quantitative, and critical research methodologies to determine appropriate approaches for communication inquiry",
      "Formulated research questions and selected evidence-based methods to investigate communication phenomena",
    ],
    comms: ["Applied research design principles to develop evidence-based internal and external communication strategies"],
    pr: ["Designed research frameworks to measure campaign effectiveness and audience sentiment"],
    marketing: ["Assessed qualitative and quantitative methods for consumer research and market analysis"],
    events: ["Used research methodologies to evaluate event outcomes and attendee satisfaction"],
    nonprofit: ["Applied mixed-methods research approaches to assess community needs and program effectiveness"],
    journalism: ["Employed critical and empirical research methods to support investigative and data-driven reporting"],
  },
  "COMM 210": {
    all: ["Investigated specialized communication topics through theoretical analysis and applied research"],
    comms: ["Explored emerging communication trends and applied findings to strategic messaging"],
    pr: ["Researched current industry issues to inform forward-thinking public relations strategy"],
    marketing: ["Analyzed contemporary communication trends relevant to evolving marketing landscapes"],
    events: ["Applied topical communication research to event strategy and audience engagement"],
    nonprofit: ["Connected current communication debates to nonprofit advocacy and community impact"],
    journalism: ["Investigated timely communication issues with potential for public-interest reporting"],
  },
  "COMM 220": {
    all: [
      "Wrote news stories, press releases, and media pitches following AP style and industry standards",
      "Practiced news gathering, interviewing, reporting, and editing across print and digital platforms",
    ],
    comms: ["Drafted press releases, talking points, and media pitches optimized for multi-platform distribution"],
    pr: ["Produced media-ready press materials including releases, pitches, and statements for earned media placement"],
    marketing: ["Created compelling copy for press releases, brand announcements, and promotional content"],
    events: ["Wrote event press releases, media advisories, and promotional copy for multi-channel distribution"],
    nonprofit: ["Crafted press releases and media pitches to amplify nonprofit programs and fundraising campaigns"],
    journalism: ["Reported, wrote, and edited news stories using professional journalistic standards and AP style"],
  },
  "COMM 221": {
    all: [
      "Produced video content using professional shooting techniques, audio capture, and editing workflows",
      "Applied visual storytelling principles including camera angles, composition, and narrative structure",
    ],
    comms: ["Created video content for organizational storytelling across social media and internal platforms"],
    pr: ["Produced media-ready video packages for press distribution, social media, and client communications"],
    marketing: ["Developed branded video content optimized for social media engagement and digital campaigns"],
    events: ["Captured and edited event highlight reels, promotional teasers, and recap videos"],
    nonprofit: ["Produced mission-driven video content showcasing program impact and beneficiary stories"],
    journalism: ["Shot, edited, and produced multimedia news packages combining video, audio, and on-screen graphics"],
  },
  "COMM 230": {
    all: ["Applied social and behavioral science frameworks to analyze communication patterns and audience behavior"],
    comms: ["Used behavioral science insights to develop evidence-based communication strategies"],
    pr: ["Applied social science research to anticipate stakeholder reactions and shape messaging strategy"],
    marketing: ["Leveraged behavioral communication research to inform consumer engagement strategies"],
    events: ["Applied audience behavior research to optimize event design and participant experience"],
    nonprofit: ["Used social science perspectives to understand community needs and improve outreach"],
    journalism: ["Applied social science analysis to provide context and depth in public-interest reporting"],
  },
  "COMM 240": {
    all: [
      "Examined communication practices through the lens of domestic diversity, equity, and inclusion",
      "Analyzed how identity, race, and cultural difference shape communication dynamics in U.S. contexts",
    ],
    comms: ["Developed culturally responsive messaging strategies for diverse domestic audiences"],
    pr: ["Integrated DEI principles into stakeholder communications and organizational messaging"],
    marketing: ["Applied diversity and inclusion insights to develop culturally authentic brand campaigns"],
    events: ["Designed inclusive programming and communications that reflect diverse community perspectives"],
    nonprofit: ["Addressed equity and representation in community engagement and advocacy communications"],
    journalism: ["Reported on domestic diversity issues with nuance, cultural competency, and contextual depth"],
  },
  "COMM 250": {
    all: [
      "Analyzed global communication practices and the impact of cultural difference on messaging and media",
      "Examined international perspectives on communication theory, research, and practice",
    ],
    comms: ["Adapted communication strategies for global audiences across cultural and linguistic contexts"],
    pr: ["Developed cross-cultural communication approaches for international stakeholder engagement"],
    marketing: ["Applied global cultural awareness to localize brand messaging for international markets"],
    events: ["Planned communications for culturally diverse audiences at international or multicultural events"],
    nonprofit: ["Integrated global perspectives into advocacy campaigns addressing transnational issues"],
    journalism: ["Covered international topics with cultural sensitivity and awareness of global media systems"],
  },
  "COMM 260": {
    all: [
      "Translated complex quantitative data into clear, audience-appropriate visual narratives",
      "Evaluated data visualizations and statistical claims for accuracy, clarity, and ethical presentation",
    ],
    comms: ["Designed data-driven reports and infographics to communicate organizational performance to stakeholders"],
    pr: ["Presented research findings and campaign metrics using clear data visualization and storytelling"],
    marketing: ["Created data visualizations and dashboards to communicate campaign performance and market insights"],
    events: ["Analyzed and presented event data including attendance metrics, engagement rates, and ROI"],
    nonprofit: ["Communicated program impact and fundraising data through compelling visual storytelling"],
    journalism: ["Applied data literacy and visualization skills to produce data-driven stories and graphics"],
  },
  "COMM 265": {
    all: [
      "Designed research studies using qualitative and quantitative methodologies with attention to ethical standards",
      "Evaluated interpretive, descriptive, and explanatory research approaches for communication inquiry",
    ],
    comms: ["Conducted primary research to support evidence-based communication strategy development"],
    pr: ["Designed surveys and focus groups to gather stakeholder insights and measure campaign effectiveness"],
    marketing: ["Applied market research methodologies to collect and analyze consumer data"],
    events: ["Designed post-event surveys and evaluation instruments to measure satisfaction and outcomes"],
    nonprofit: ["Conducted community needs assessments and program evaluations using mixed-methods research"],
    journalism: ["Applied rigorous research methods to verify sources, analyze data, and support investigative reporting"],
  },
  "COMM 294": {
    all: ["Explored specialized communication topics through focused study and applied analysis"],
    comms: ["Investigated emerging communication trends through topic-specific coursework"],
    pr: ["Studied specialized public relations and communication topics"],
    marketing: ["Explored niche marketing communication topics through focused research"],
    events: ["Applied specialized communication concepts to event and experiential contexts"],
    nonprofit: ["Examined communication topics relevant to nonprofit advocacy and community engagement"],
    journalism: ["Investigated specialized journalism and media topics through focused study"],
  },
  "COMM 298": {
    all: [
      "Completed professional communication training in a workplace setting during summer session",
      "Gained hands-on experience complementing academic coursework in a professional environment",
    ],
    comms: ["Applied classroom communication skills in a professional work environment"],
    pr: ["Gained practical public relations experience in a professional setting"],
    marketing: ["Developed applied marketing communication skills through professional training"],
    events: ["Contributed to professional events and communications in a workplace setting"],
    nonprofit: ["Supported nonprofit or community-based communication initiatives in a professional role"],
    journalism: ["Practiced professional journalism skills in a real-world newsroom or media environment"],
  },
  "COMM 300": {
    all: [
      "Applied major communication theories spanning philosophical, conceptual, and critical traditions to real-world scenarios",
      "Evaluated competing theoretical frameworks to explain communication phenomena across media and interpersonal contexts",
    ],
    comms: ["Grounded strategic communication decisions in established theoretical frameworks"],
    pr: ["Applied communication theory to anticipate stakeholder behavior and design persuasive campaigns"],
    marketing: ["Used theoretical models of audience behavior and message processing to inform campaign strategy"],
    events: ["Applied group communication and organizational theory to optimize event planning and execution"],
    nonprofit: ["Connected communication theory to mission-driven outreach and community engagement strategy"],
    journalism: ["Applied media theory and critical frameworks to strengthen editorial judgment and news analysis"],
  },
  "COMM 302": {
    all: [
      "Designed and conducted original quantitative research including surveys, experiments, and content analysis",
      "Collected, coded, and analyzed quantitative datasets to draw evidence-based conclusions about communication",
    ],
    comms: ["Measured communication effectiveness using survey instruments and statistical analysis"],
    pr: ["Conducted quantitative media analysis and stakeholder surveys to inform PR strategy and evaluate campaigns"],
    marketing: ["Designed consumer surveys and analyzed quantitative data to support data-driven marketing decisions"],
    events: ["Created and administered post-event surveys, then analyzed results to measure satisfaction and ROI"],
    nonprofit: ["Evaluated program outcomes and donor engagement using quantitative research methods"],
    journalism: ["Applied quantitative analysis and data skills to support precision reporting and fact-checking"],
  },
  "COMM 304": {
    all: [
      "Designed and conducted original qualitative research using ethnography, interviews, and participant observation",
      "Systematically coded and analyzed qualitative data to generate interpretive findings about communication",
    ],
    comms: ["Conducted stakeholder interviews and focus groups to surface insights for communication strategy"],
    pr: ["Gathered qualitative audience insights through interviews and ethnographic methods to shape messaging"],
    marketing: ["Conducted qualitative consumer research including in-depth interviews and observational studies"],
    events: ["Gathered attendee feedback through qualitative methods to improve event design and experience"],
    nonprofit: ["Conducted community interviews and participatory research to understand constituent needs"],
    journalism: ["Used ethnographic methods, in-depth interviewing, and field observation to develop feature stories"],
  },
  "COMM 306": {
    all: [
      "Applied rhetorical, critical, and cultural analysis methods to evaluate public messages and media texts",
      "Produced written criticism distinguishing between popular and scholarly evaluation of communication",
    ],
    comms: ["Evaluated organizational messaging and public discourse for rhetorical effectiveness and cultural resonance"],
    pr: ["Analyzed media coverage and public messaging to assess reputation, framing, and audience reception"],
    marketing: ["Critically evaluated advertising and brand messaging for persuasive strategy and cultural impact"],
    events: ["Assessed event communications and promotional materials for rhetorical effectiveness"],
    nonprofit: ["Analyzed advocacy messaging and public campaigns for persuasive impact and cultural sensitivity"],
    journalism: ["Applied critical analysis skills to evaluate media performance, bias, and public discourse quality"],
  },
  "COMM 320": {
    all: [
      "Produced original reported stories demonstrating research, interviewing, and analytical writing skills",
      "Evaluated ethical pressures of contemporary journalism and their impact on reporting practices",
    ],
    comms: ["Applied journalistic research and writing skills to produce clear, accurate organizational content"],
    pr: ["Wrote media-ready content with journalistic rigor, improving placement potential with news outlets"],
    marketing: ["Created editorially-driven brand content using journalistic research and storytelling standards"],
    events: ["Produced event coverage and feature stories for print and digital distribution"],
    nonprofit: ["Wrote impact stories and organizational updates using professional journalism standards"],
    journalism: ["Reported, researched, and wrote original news stories for print and digital publication"],
  },
  "COMM 321": {
    all: [
      "Managed full video production lifecycle from preproduction through post, including writing, shooting, and editing",
      "Produced a short-form video project incorporating principles of aesthetics, narrative, and sound design",
    ],
    comms: ["Produced professional video content for internal communications, social media, and external campaigns"],
    pr: ["Created broadcast-ready video packages for media distribution and client storytelling"],
    marketing: ["Produced branded video content for digital marketing campaigns and social media channels"],
    events: ["Directed event documentation including promotional videos, recaps, and live coverage"],
    nonprofit: ["Produced impact videos and donor-facing content showcasing organizational mission and outcomes"],
    journalism: ["Produced broadcast-quality news packages combining field footage, interviews, and post-production editing"],
  },
  "COMM 325": {
    all: [
      "Analyzed interpersonal relationship dynamics including impression management, conflict resolution, and trust-building",
    ],
    comms: ["Applied interpersonal communication theory to strengthen internal team dynamics and client relationships"],
    pr: ["Managed client and media relationships using evidence-based interpersonal communication strategies"],
    marketing: ["Applied relationship-building techniques to strengthen customer loyalty and brand community"],
    events: ["Managed vendor, client, and attendee relationships using interpersonal communication best practices"],
    nonprofit: ["Built and maintained donor, volunteer, and community relationships through skilled interpersonal engagement"],
    journalism: ["Developed source relationships and interviewing rapport essential for beat reporting"],
  },
  "COMM 326": {
    all: [
      "Analyzed nonverbal communication channels including vocal variation, body language, and contextual cues across professional settings",
    ],
    comms: ["Applied nonverbal communication awareness to improve presentations, meetings, and cross-cultural interactions"],
    pr: ["Coached spokespeople and prepared clients for media appearances with attention to nonverbal delivery"],
    marketing: ["Leveraged understanding of nonverbal cues to strengthen brand presentations and consumer interactions"],
    events: ["Managed presenter coaching and speaker preparation with focus on stage presence and delivery"],
    nonprofit: ["Enhanced donor meetings and community presentations through awareness of nonverbal communication"],
    journalism: ["Applied nonverbal awareness to interview settings and on-camera presentation"],
  },
  "COMM 330": {
    all: [
      "Analyzed media production processes and applied theories of media effects on individual and societal behavior",
      "Evaluated how media content shapes public opinion, attitudes, and cultural norms",
    ],
    comms: ["Applied media effects research to predict how organizational messaging will be received across platforms"],
    pr: ["Used media effects theory to anticipate public reaction and design strategic media placements"],
    marketing: ["Applied media effects and audience behavior models to optimize media planning and content strategy"],
    events: ["Assessed how media coverage and social sharing amplify event reach and shape audience perceptions"],
    nonprofit: ["Evaluated how media framing influences public attitudes toward social issues and nonprofit causes"],
    journalism: ["Applied media effects scholarship to critically evaluate news coverage and its impact on public understanding"],
  },
  "COMM 333": {
    all: [
      "Produced podcast episodes from concept through post-production, including research, scripting, recording, and editing",
      "Developed professional audio recording, sound mixing, and narrative storytelling skills",
    ],
    comms: ["Created audio content for organizational storytelling and brand podcasts across digital platforms"],
    pr: ["Produced earned and owned media audio content to amplify client stories and organizational messaging"],
    marketing: ["Developed branded podcast content and audio marketing assets for audience engagement"],
    events: ["Produced event-related podcast content including interviews, previews, and post-event recaps"],
    nonprofit: ["Created community-engagement podcasts exploring social issues and amplifying constituent voices"],
    journalism: ["Produced investigative and narrative podcast episodes using professional audio journalism techniques"],
  },
  "COMM 335": {
    all: [
      "Analyzed legal and regulatory frameworks governing media including free speech, copyright, privacy, and content moderation",
      "Evaluated power dynamics among government, corporate, and civil society actors in media policy debates",
    ],
    comms: ["Ensured organizational messaging complies with media law, copyright, and data privacy regulations"],
    pr: ["Advised on legal considerations for media relations, content distribution, and crisis response"],
    marketing: ["Applied knowledge of copyright, data privacy, and advertising regulations to marketing campaigns"],
    events: ["Ensured event promotions and media use comply with copyright, licensing, and privacy regulations"],
    nonprofit: ["Navigated media policy issues relevant to advocacy, lobbying, and nonprofit communications"],
    journalism: ["Applied press law, source protection, and First Amendment principles to reporting decisions"],
  },
  "COMM 338": {
    all: [
      "Analyzed media's role in shaping public perception of conflict, protest, crime, and political violence",
    ],
    comms: ["Applied conflict communication frameworks to manage organizational messaging during sensitive events"],
    pr: ["Developed crisis messaging strategies informed by research on media framing of conflict"],
    marketing: ["Assessed brand risk exposure by analyzing how media frames controversy and social conflict"],
    events: ["Prepared contingency communications for events occurring during politically sensitive periods"],
    nonprofit: ["Analyzed media coverage of social movements to inform advocacy communication strategy"],
    journalism: ["Covered conflict, protest, and public safety stories with analytical depth and contextual framing"],
  },
  "COMM 340": {
    all: [
      "Analyzed health communication across provider-patient, public campaign, and media contexts",
      "Evaluated how language, culture, diversity, and institutional structures shape health messaging and outcomes",
    ],
    comms: ["Developed health-focused organizational communications informed by patient and public health perspectives"],
    pr: ["Created public health messaging and campaign communications addressing diverse community audiences"],
    marketing: ["Applied health communication principles to wellness brand messaging and health-sector marketing"],
    events: ["Planned health awareness events and communications sensitive to diverse community health needs"],
    nonprofit: ["Designed public health outreach campaigns addressing disparities in access and health literacy"],
    journalism: ["Reported on health, public health policy, and healthcare systems with accuracy and cultural sensitivity"],
  },
  "COMM 350": {
    all: [
      "Analyzed group dynamics including leadership, decision-making, conflict resolution, and coalition formation",
      "Applied small group communication theory to improve team effectiveness and collaborative outcomes",
    ],
    comms: ["Facilitated cross-functional team communication and consensus-building for organizational initiatives"],
    pr: ["Led team-based campaign development, managing roles, timelines, and collaborative decision-making"],
    marketing: ["Coordinated cross-functional marketing teams and facilitated collaborative campaign development"],
    events: ["Managed event planning teams, delegating tasks and facilitating group decision-making under deadlines"],
    nonprofit: ["Facilitated volunteer coordination and committee-based planning using group communication principles"],
    journalism: ["Collaborated in newsroom teams, managing editorial workflow and cross-beat coordination"],
  },
  "COMM 353": {
    all: [
      "Analyzed organizational communication structures including networks, technologies, and internal messaging systems",
      "Evaluated management communication practices and their impact on workplace culture and productivity",
    ],
    comms: ["Assessed and improved internal communication channels, employee engagement strategies, and organizational culture"],
    pr: ["Aligned internal and external messaging to strengthen organizational reputation and employee advocacy"],
    marketing: ["Improved cross-departmental coordination and marketing team communication workflows"],
    events: ["Optimized organizational communication for event logistics, vendor management, and team coordination"],
    nonprofit: ["Strengthened internal communications across staff, board, and volunteer networks"],
    journalism: ["Analyzed newsroom organizational structures and their impact on editorial workflow and output"],
  },
  "COMM 356": {
    all: [
      "Developed integrated strategic communication plans spanning advertising, public relations, and promotions",
      "Conducted strategic research, media planning, and brand analysis to support campaign execution",
    ],
    comms: ["Designed multi-channel strategic communication campaigns aligned with organizational objectives"],
    pr: ["Executed integrated PR strategies combining earned, owned, and paid media for maximum impact"],
    marketing: ["Built strategic marketing plans incorporating branding, advertising, media buying, and promotional tactics"],
    events: ["Developed strategic promotional plans for events using advertising, PR, and social media integration"],
    nonprofit: ["Created integrated communications strategies to advance nonprofit visibility and donor engagement"],
    journalism: ["Applied strategic communication analysis to evaluate how organizations shape public narratives"],
  },
  "COMM 358": {
    all: [
      "Managed public relations campaigns including media relations, crisis communication, and reputation management",
      "Developed corporate communications addressing DEI, sustainability, and corporate social responsibility",
    ],
    comms: ["Executed comprehensive communications strategies including media relations, crisis response, and stakeholder engagement"],
    pr: ["Led PR campaign development from research through evaluation, managing media relations and crisis response"],
    marketing: ["Integrated public relations tactics with broader marketing strategy to strengthen brand reputation"],
    events: ["Managed event PR including media outreach, press materials, and post-event coverage"],
    nonprofit: ["Developed mission-driven PR campaigns promoting organizational impact, diversity, and community engagement"],
    journalism: ["Evaluated corporate PR practices and media dependency on institutional sources with critical perspective"],
  },
  "COMM 360": {
    all: [
      "Applied public relations strategies to advance social justice causes including fair representation, economic justice, and community development",
      "Analyzed the relationship between news media and PR industries through critical and historical lenses",
    ],
    comms: ["Developed purpose-driven communications strategies that advance organizational values and community impact"],
    pr: ["Executed advocacy-focused PR campaigns promoting diversity, inclusion, environmental justice, and workers' rights"],
    marketing: ["Created cause marketing and social impact campaigns aligned with brand values and community needs"],
    events: ["Planned community-facing events and advocacy actions supported by strategic PR and media outreach"],
    nonprofit: ["Led nonprofit communications campaigns advancing social justice, community development, and equitable representation"],
    journalism: ["Applied critical media analysis to evaluate PR influence on news coverage and public information"],
  },
  "COMM 370": {
    all: [
      "Analyzed how rhetorical strategies—emotion, reason, and values—persuade audiences and drive collective action",
      "Studied the creation of meaning, contestation of power, and shaping of public memory through rhetoric",
    ],
    comms: ["Crafted rhetorically persuasive organizational messaging that motivates action and builds consensus"],
    pr: ["Designed persuasive public-facing messaging using rhetorical frameworks to shift opinion and drive engagement"],
    marketing: ["Applied rhetorical strategy to craft compelling brand narratives and persuasive advertising copy"],
    events: ["Developed keynote themes and event messaging using rhetorical principles of persuasion and narrative"],
    nonprofit: ["Crafted advocacy messaging and fundraising appeals using rhetorical techniques that inspire donor action"],
    journalism: ["Analyzed political rhetoric and public persuasion with critical perspective for opinion and analysis writing"],
  },
  "COMM 380": {
    all: [
      "Compared international media systems and analyzed the impact of globalization on media development worldwide",
      "Examined media's role in shaping national identity, social change, and cross-cultural understanding",
    ],
    comms: ["Adapted communication strategies for international contexts with awareness of global media ecosystems"],
    pr: ["Developed culturally informed international PR strategies sensitive to regional media norms and audiences"],
    marketing: ["Applied global media analysis to inform international brand positioning and market entry strategies"],
    events: ["Planned communications for international events with awareness of cross-cultural media dynamics"],
    nonprofit: ["Designed global advocacy communications sensitive to transnational media systems and cultural contexts"],
    journalism: ["Reported on international topics with understanding of comparative media systems and global information flows"],
  },
  "COMM 384": {
    all: [
      "Analyzed media representation of marginalized groups including racial minorities, LGBTQ+ communities, and people with disabilities",
      "Evaluated how media stereotypes shape audience identity perceptions and intergroup attitudes",
    ],
    comms: ["Developed inclusive communications strategies informed by research on media representation and bias"],
    pr: ["Advised on equitable representation in organizational messaging and campaign imagery"],
    marketing: ["Applied representation research to develop authentic, inclusive brand campaigns free of harmful stereotypes"],
    events: ["Ensured event communications and programming reflect diverse and equitable representation"],
    nonprofit: ["Advocated for fair media representation of underserved communities in organizational communications"],
    journalism: ["Reported on issues affecting marginalized communities with accuracy, context, and equitable representation"],
  },
  "COMM 397": {
    all: ["Completed interdisciplinary coursework integrating communication with other academic fields"],
    comms: ["Applied cross-disciplinary perspectives to develop innovative communication strategies"],
    pr: ["Integrated knowledge from multiple disciplines into public relations strategy and execution"],
    marketing: ["Applied interdisciplinary insights to enrich marketing strategy and creative development"],
    events: ["Brought cross-disciplinary perspectives to event concept development and audience engagement"],
    nonprofit: ["Connected communication skills with interdisciplinary frameworks relevant to nonprofit missions"],
    journalism: ["Applied interdisciplinary knowledge to enrich reporting depth and analytical perspective"],
  },
  "COMM 403": {
    all: [
      "Delivered extemporaneous and impromptu presentations on complex social, political, and business topics",
      "Engaged in structured debate and critique of public controversy with evidence-based argumentation",
    ],
    comms: ["Represented organizations in high-stakes speaking situations including panels, town halls, and media interviews"],
    pr: ["Served as a skilled public spokesperson capable of fielding tough questions and managing live Q&A"],
    marketing: ["Presented campaign strategies and client pitches with polished, confident delivery under pressure"],
    events: ["Emceed events and moderated panel discussions with professional poise and audience engagement"],
    nonprofit: ["Delivered compelling presentations to donors, boards, and community stakeholders to advance organizational mission"],
    journalism: ["Conducted live interviews and delivered on-air analysis with clarity and composure"],
  },
  "COMM 421": {
    all: [
      "Reported, wrote, produced, and distributed multimedia news content across print, broadcast, and digital platforms",
      "Applied digital storytelling techniques including social media newsgathering and multi-platform distribution",
    ],
    comms: ["Produced multi-platform content including written, video, and social media assets for organizational communications"],
    pr: ["Created multimedia press materials and digital newsroom content for multi-platform media distribution"],
    marketing: ["Developed multimedia brand content optimized for engagement across web, social, and email platforms"],
    events: ["Produced multi-platform event coverage including live social media, written recaps, and video highlights"],
    nonprofit: ["Created multimedia impact stories distributed across web, social media, and email for donor engagement"],
    journalism: ["Produced professional multimedia news packages for diverse audiences across digital, print, and broadcast"],
  },
  "COMM 422": {
    all: ["Analyzed family communication theory including identity development, role formation, and relational dynamics across the lifespan"],
    comms: ["Applied relational communication theory to inform family-oriented messaging and audience segmentation"],
    pr: ["Developed communications informed by family dynamics research for consumer and community campaigns"],
    marketing: ["Applied family communication insights to brand messaging targeting family audiences and household decision-makers"],
    events: ["Designed family-inclusive event programming and communications informed by developmental communication research"],
    nonprofit: ["Developed family-centered program communications and outreach informed by communication research"],
    journalism: ["Applied family communication scholarship to report on education, childcare, and family policy issues"],
  },
  "COMM 432": {
    all: ["Analyzed film as a vehicle for cultural expression and political discourse using historical and ideological criticism"],
    comms: ["Applied cultural analysis skills to evaluate how visual media shapes organizational and brand narratives"],
    pr: ["Assessed how film and visual culture influence public perception and brand storytelling"],
    marketing: ["Applied cultural criticism to evaluate advertising, branded content, and visual storytelling strategy"],
    events: ["Curated culturally significant film and media programming for events and screening series"],
    nonprofit: ["Analyzed how film and media shape public attitudes toward social issues relevant to organizational mission"],
    journalism: ["Produced culturally informed film and entertainment criticism and analysis"],
  },
  "COMM 433": {
    all: ["Analyzed independent cinema as a vehicle for social and political change, emphasizing diverse voices and representation"],
    comms: ["Applied knowledge of independent media production to develop authentic, voice-driven content strategies"],
    pr: ["Evaluated how independent media amplifies underrepresented perspectives in public discourse"],
    marketing: ["Applied indie storytelling aesthetics and authenticity principles to branded content development"],
    events: ["Programmed independent film screenings and cultural events highlighting diverse creative voices"],
    nonprofit: ["Connected independent media advocacy to organizational storytelling and social impact campaigns"],
    journalism: ["Analyzed independent media's role in amplifying stories and perspectives absent from mainstream coverage"],
  },
  "COMM 434": {
    all: ["Developed critical approaches to documentary film analysis, evaluating form, content, and nonfiction storytelling techniques"],
    comms: ["Applied documentary storytelling principles to produce authentic, narrative-driven organizational content"],
    pr: ["Used documentary techniques to develop long-form brand stories and impact-focused content"],
    marketing: ["Applied nonfiction storytelling and documentary techniques to branded content and video marketing"],
    events: ["Curated documentary screenings and produced nonfiction event content capturing authentic stories"],
    nonprofit: ["Applied documentary filmmaking principles to produce compelling impact and advocacy videos"],
    journalism: ["Produced documentary-style journalism combining in-depth research with visual narrative storytelling"],
  },
  "COMM 437": {
    all: [
      "Wrote scripts for commercial, documentary, and narrative screen media following industry standards",
      "Applied professional writing and production conventions used in screen media industries",
    ],
    comms: ["Wrote scripts for organizational videos, training content, and promotional screen media"],
    pr: ["Scripted media-ready video content including brand stories, testimonials, and PSAs"],
    marketing: ["Wrote commercial scripts and branded video content for digital and broadcast distribution"],
    events: ["Scripted event promotional videos, speaker introductions, and recap content"],
    nonprofit: ["Wrote impact video scripts and donor-facing content for fundraising and awareness campaigns"],
    journalism: ["Scripted broadcast news packages, documentary segments, and multimedia story components"],
  },
  "COMM 440": {
    all: ["Analyzed communication practices surrounding death, dying, and end-of-life policy across personal, institutional, and media contexts"],
    comms: ["Applied sensitive communication strategies to topics involving loss, grief, and organizational transitions"],
    pr: ["Managed sensitive organizational communications around health crises, loss, and community support"],
    marketing: ["Developed compassionate messaging strategies for health, wellness, and end-of-life care brands"],
    events: ["Planned memorial events and sensitive community gatherings with appropriate communication protocols"],
    nonprofit: ["Developed empathetic communications for hospice, healthcare, and grief support organizations"],
    journalism: ["Reported on end-of-life policy, healthcare ethics, and community health issues with sensitivity and depth"],
  },
  "COMM 442": {
    all: ["Analyzed communication practices that construct and maintain racial power structures in media, education, policy, and technology"],
    comms: ["Applied critical race communication analysis to develop anti-racist organizational messaging and practices"],
    pr: ["Integrated racial equity frameworks into organizational PR strategy and public messaging"],
    marketing: ["Evaluated marketing and advertising practices for racial bias and developed equitable alternatives"],
    events: ["Designed equitable event programming and communications informed by critical race analysis"],
    nonprofit: ["Applied critical whiteness scholarship to strengthen racial justice advocacy and organizational communications"],
    journalism: ["Reported on systemic racism and institutional inequity with analytical depth and structural context"],
  },
  "COMM 445": {
    all: ["Analyzed gender construction and communication, examining stereotypes, cultural norms, and gendered communication styles"],
    comms: ["Developed gender-inclusive organizational communications free of stereotypical framing"],
    pr: ["Ensured gender-equitable representation in campaign messaging and public communications"],
    marketing: ["Applied gender communication research to create inclusive brand messaging and avoid stereotyping"],
    events: ["Designed gender-inclusive event programming and communications"],
    nonprofit: ["Advanced gender equity in nonprofit communications and advocacy campaigns"],
    journalism: ["Covered gender issues with nuance, avoiding stereotypical framing in reporting and sourcing"],
  },
  "COMM 455": {
    all: [
      "Prepared for and conducted employment, journalistic, and appraisal interviews using structured techniques",
      "Applied negotiation strategies including alternative dispute resolution and principled bargaining",
    ],
    comms: ["Conducted stakeholder interviews and negotiated agreements using principled communication techniques"],
    pr: ["Managed media interviews and negotiated coverage terms with journalists and editors"],
    marketing: ["Negotiated vendor contracts and partnership terms using structured bargaining techniques"],
    events: ["Negotiated venue contracts, vendor agreements, and sponsorship terms for events"],
    nonprofit: ["Conducted donor meetings and partnership negotiations using interpersonal and bargaining skills"],
    journalism: ["Conducted professional journalistic interviews using structured questioning and rapport-building techniques"],
  },
  "COMM 456": {
    all: [
      "Developed data-driven digital strategy plans using analytics collection, analysis, and reporting",
      "Evaluated technical, legal, and ethical dimensions of strategic digital and social media campaigns",
    ],
    comms: ["Managed digital communication strategy using platform analytics to optimize engagement and reach"],
    pr: ["Planned and measured digital PR campaigns using social media analytics and performance data"],
    marketing: ["Built and executed digital marketing strategies informed by web analytics, SEO, and social media metrics"],
    events: ["Developed digital promotion strategies for events using social media analytics and targeted content"],
    nonprofit: ["Designed data-driven digital fundraising and awareness campaigns using social media analytics"],
    journalism: ["Applied digital analytics to measure audience engagement and optimize distribution strategy"],
  },
  "COMM 458": {
    all: [
      "Developed crisis communication plans including risk assessment, issue management, and real-time response protocols",
      "Practiced communicating under pressure through media simulations and high-stakes scenario exercises",
    ],
    comms: ["Led organizational crisis communication planning including stakeholder messaging, media response, and internal updates"],
    pr: ["Managed crisis communications including drafting holding statements, media responses, and recovery plans"],
    marketing: ["Developed brand crisis response protocols and reputation management strategies for digital environments"],
    events: ["Created contingency communication plans for event disruptions, safety incidents, and public-facing crises"],
    nonprofit: ["Prepared organizational crisis response plans addressing reputational, operational, and community-impact scenarios"],
    journalism: ["Covered breaking news and crisis events with speed, accuracy, and contextual analysis"],
  },
  "COMM 460": {
    all: [
      "Analyzed persuasive messaging using rhetorical, behavioral, and cognitive frameworks",
      "Created and ethically critiqued persuasive messages across media, political, and interpersonal contexts",
    ],
    comms: ["Designed persuasive internal and external communications using evidence-based influence strategies"],
    pr: ["Crafted compelling media pitches, opinion pieces, and public statements using persuasion theory"],
    marketing: ["Applied cognitive and behavioral persuasion models to advertising copy and conversion optimization"],
    events: ["Developed persuasive sponsorship proposals and event marketing materials that drive registration"],
    nonprofit: ["Wrote persuasive grant proposals, fundraising appeals, and advocacy messages using influence frameworks"],
    journalism: ["Analyzed political and commercial persuasion with critical perspective for investigative and opinion writing"],
  },
  "COMM 462": {
    all: [
      "Analyzed political communication processes including campaign strategy, debates, advertising, propaganda, and government-media relations",
      "Evaluated the relationship between public opinion, rhetorical strategy, and political messaging",
    ],
    comms: ["Applied political communication analysis to organizational messaging during politically sensitive periods"],
    pr: ["Managed public affairs communications and government relations using political messaging frameworks"],
    marketing: ["Assessed political climate and public sentiment to guide brand positioning on social issues"],
    events: ["Planned politically-themed events and managed communications for civic engagement programming"],
    nonprofit: ["Developed advocacy campaigns and voter engagement communications informed by political communication research"],
    journalism: ["Covered elections, policy debates, and political institutions with analytical depth and critical perspective"],
  },
  "COMM 463": {
    all: [
      "Analyzed sports media development, coverage, business operations, and contemporary issues in sports communication",
      "Evaluated sports media audiences, fan engagement, and the cultural significance of sports in American society",
    ],
    comms: ["Applied sports communication principles to fan engagement, athlete branding, and team messaging"],
    pr: ["Managed sports PR including athlete communications, game-day media operations, and crisis response"],
    marketing: ["Developed sports marketing strategies including fan engagement, sponsorship activation, and social media"],
    events: ["Planned and promoted sporting events and fan experiences using targeted media and promotional strategies"],
    nonprofit: ["Leveraged sports communication strategies for community-building events and youth engagement programs"],
    journalism: ["Covered sports news, features, and analysis across print, digital, and broadcast platforms"],
  },
  "COMM 475": {
    all: [
      "Analyzed intercultural communication dynamics including values, language, identity, and adaptation across cultural contexts",
      "Enhanced flexibility and competence in cross-cultural interpersonal and professional interactions",
    ],
    comms: ["Developed culturally adaptive communication strategies for diverse internal and external audiences"],
    pr: ["Managed multicultural stakeholder communications with sensitivity to cultural norms and expectations"],
    marketing: ["Applied intercultural communication competencies to develop culturally resonant brand campaigns"],
    events: ["Designed culturally inclusive events and communications that honor diverse community traditions"],
    nonprofit: ["Built cross-cultural community relationships and adapted outreach for linguistically diverse populations"],
    journalism: ["Reported across cultural contexts with sensitivity, accuracy, and awareness of intercultural dynamics"],
  },
  "COMM 480": {
    all: ["Conducted in-depth analysis of international media systems and transnational cultural practices in a specific region"],
    comms: ["Applied regional media expertise to develop communication strategies for international audiences"],
    pr: ["Developed region-specific PR strategies informed by deep knowledge of local media systems"],
    marketing: ["Applied regional media analysis to inform market entry and localization strategies"],
    events: ["Planned communications for international events informed by regional media and cultural expertise"],
    nonprofit: ["Developed region-specific advocacy communications informed by local media landscapes"],
    journalism: ["Reported on international media systems and cultural practices with regional expertise"],
  },
  "COMM 481": {
    all: ["Analyzed human communication practices in a specific international context with attention to cultural and regional dynamics"],
    comms: ["Adapted communication approaches for international contexts using region-specific cultural knowledge"],
    pr: ["Developed culturally informed international stakeholder communications"],
    marketing: ["Applied cross-cultural communication insights to international brand messaging"],
    events: ["Designed event communications for international or multicultural audiences"],
    nonprofit: ["Developed globally informed advocacy communications for international audiences"],
    journalism: ["Reported on international communication issues with regional context and cultural sensitivity"],
  },
  "COMM 482": {
    all: ["Analyzed research on electronic media's impact on children including violence, stereotypes, advertising, and educational uses"],
    comms: ["Applied child-audience communication research to develop age-appropriate organizational messaging"],
    pr: ["Advised on family-friendly brand communications informed by research on children and media"],
    marketing: ["Applied children's media research to develop ethical, age-appropriate marketing communications"],
    events: ["Designed child-friendly event programming and communications informed by media effects research"],
    nonprofit: ["Developed youth-focused outreach informed by research on media's role in child development"],
    journalism: ["Reported on children's media, screen time policy, and youth digital safety with research-backed analysis"],
  },
  "COMM 483": {
    all: ["Analyzed teen media consumption, youth culture, and how young people actively create and engage with media"],
    comms: ["Applied youth media research to develop authentic communication strategies targeting teen audiences"],
    pr: ["Developed Gen Z-informed PR strategies grounded in research on youth media behavior"],
    marketing: ["Applied teen media consumption research to develop culturally authentic youth marketing campaigns"],
    events: ["Designed youth-focused event experiences informed by research on teen media engagement"],
    nonprofit: ["Created youth engagement strategies informed by research on teen media production and consumption"],
    journalism: ["Reported on youth culture, teen media, and generational trends with research-driven depth"],
  },
  "COMM 488": {
    all: [
      "Collaborated in multicultural and virtual teams to complete projects requiring diversity training and group problem-solving",
      "Applied intercultural and small group theory to facilitate effective team development and decision-making",
    ],
    comms: ["Led virtual and multicultural teams through collaborative projects using inclusive facilitation techniques"],
    pr: ["Managed global client teams and cross-cultural collaboration on PR campaigns"],
    marketing: ["Coordinated multicultural marketing teams and facilitated inclusive brainstorming and strategy sessions"],
    events: ["Managed diverse event planning teams in virtual and in-person settings"],
    nonprofit: ["Facilitated multicultural volunteer and staff teams in collaborative nonprofit projects"],
    journalism: ["Collaborated with diverse newsroom teams on cross-cultural stories and joint reporting projects"],
  },
  "COMM 492": {
    all: [
      "Completed capstone project integrating communication coursework with interdisciplinary perspectives and career preparation",
      "Demonstrated ability to apply communication theory and practice to solve real-world challenges",
    ],
    comms: ["Produced a professional capstone deliverable demonstrating integrated communication strategy and execution"],
    pr: ["Completed a portfolio-ready capstone project demonstrating end-to-end public relations competency"],
    marketing: ["Delivered a capstone marketing project integrating research, strategy, creative, and evaluation"],
    events: ["Produced a capstone project demonstrating event communication planning and professional readiness"],
    nonprofit: ["Completed a mission-driven capstone project connecting communication skills to social impact"],
    journalism: ["Produced a portfolio-quality capstone project demonstrating professional journalism competency"],
  },
  "COMM 493": {
    all: [
      "Contributed to student media operations in a convergent, multi-platform production environment",
      "Applied industry best practices in collaborative media production across USD's media outlets",
    ],
    comms: ["Gained hands-on experience producing content for a multi-platform media organization"],
    pr: ["Practiced media production and distribution in a collaborative newsroom-style environment"],
    marketing: ["Created multi-platform content in a collaborative production setting following industry standards"],
    events: ["Produced event-related media content in a collaborative, deadline-driven production environment"],
    nonprofit: ["Applied media production skills in a collaborative setting to amplify organizational stories"],
    journalism: ["Practiced professional journalism in a working student newsroom across print, digital, and broadcast"],
  },
  "COMM 495": {
    all: [
      "Designed and executed original research or creative project demonstrating advanced critical thinking and professional writing",
      "Presented original findings to academic and professional audiences",
    ],
    comms: ["Produced an original research deliverable demonstrating strategic communication expertise"],
    pr: ["Completed an independent research or creative project with direct application to PR practice"],
    marketing: ["Produced original marketing research or creative work demonstrating analytical and strategic skills"],
    events: ["Completed an original project demonstrating event strategy, research, or creative development"],
    nonprofit: ["Produced mission-driven research addressing communication challenges in nonprofit contexts"],
    journalism: ["Produced an original investigative or long-form journalism project from research through publication"],
  },
  "COMM 496": {
    all: [
      "Assisted faculty in conducting original academic research including literature review, data collection, and analysis",
      "Managed research project logistics including participant recruitment, fieldwork, and manuscript preparation",
    ],
    comms: ["Applied hands-on research skills including project management, data collection, and analytical writing"],
    pr: ["Contributed to original communication research with direct applications to PR strategy and evaluation"],
    marketing: ["Supported primary research efforts including survey design, data collection, and analysis"],
    events: ["Applied research project management skills including scheduling, data collection, and reporting"],
    nonprofit: ["Contributed to academic research addressing communication challenges relevant to nonprofit work"],
    journalism: ["Applied rigorous research methods to support investigative projects and data-driven reporting"],
  },
  "COMM 498": {
    all: [
      "Completed a professional communication internship integrating academic coursework with workplace experience",
      "Produced an electronic portfolio demonstrating professional competencies developed through internship",
    ],
    comms: ["Gained professional communication experience through a supervised internship with portfolio deliverables"],
    pr: ["Completed a PR or communications internship, producing a professional portfolio of work samples"],
    marketing: ["Gained hands-on marketing experience through a professional internship with documented deliverables"],
    events: ["Completed an event or communications internship with professional portfolio documentation"],
    nonprofit: ["Completed a nonprofit communication internship, producing portfolio-ready work samples"],
    journalism: ["Completed a journalism or media internship, building a professional clip portfolio"],
  },
};

const CAREER_FIELDS = [
  { id: "comms", label: "Communications", icon: "💬" },
  { id: "pr", label: "Public Relations", icon: "📢" },
  { id: "marketing", label: "Marketing", icon: "📊" },
  { id: "events", label: "Events Planning", icon: "🎪" },
  { id: "nonprofit", label: "Nonprofit", icon: "🤝" },
  { id: "journalism", label: "Journalism", icon: "📰" },
];

const FIELD_SUMMARIES = {
  comms: "Your coursework demonstrates strong foundations in strategic messaging, media production, audience analysis, and organizational communication — the building blocks employers look for in communications roles.",
  pr: "Your courses have built a skill set spanning media relations, crisis response, campaign development, and stakeholder engagement — core competencies for public relations careers.",
  marketing: "Your academic background combines audience research, persuasive messaging, digital strategy, and brand storytelling — the analytical and creative mix that marketing employers value.",
  events: "Your coursework has developed skills in team coordination, multimedia production, public speaking, and strategic promotion — directly applicable to event planning and management.",
  nonprofit: "Your courses have prepared you with mission-driven communication, community engagement, advocacy strategy, and research skills that nonprofit organizations need.",
  journalism: "Your training spans reporting, multimedia production, research methods, and critical analysis — the professional foundation for careers in news and media.",
};

const FIELD_TIPS = {
  comms: [
    "Quantify your work wherever possible — 'Wrote 12 press releases' or 'Managed social media reaching 3,000+ followers' stands out more than vague descriptions.",
    "Highlight any real-world projects, client work, or internship deliverables alongside your coursework to show applied experience.",
  ],
  pr: [
    "Include a 'Skills' section listing media relations, AP style, crisis communication, social media management, and any PR tools (Cision, Meltwater, etc.) you've used.",
    "If you have clips, press releases, or campaign samples, reference them alongside these bullets in a digital portfolio.",
  ],
  marketing: [
    "Employers want to see both creative and analytical skills — pair storytelling bullets with data/analytics bullets for the strongest resume.",
    "List specific tools and platforms you've used (Google Analytics, Canva, Hootsuite, Mailchimp, etc.) in a dedicated Skills section.",
  ],
  events: [
    "Emphasize logistics, vendor coordination, and budget management — even from class projects. Specifics like 'coordinated 5-person team for 200-attendee event' go far.",
    "Highlight any experience with event technology platforms, registration systems, or project management tools.",
  ],
  nonprofit: [
    "Lead with mission-alignment and impact — nonprofit hiring managers want to see that you care about the cause, not just the job.",
    "Highlight grant writing, fundraising communications, and volunteer coordination experience, even from class or campus activities.",
  ],
  journalism: [
    "Your resume should be paired with a clips portfolio — link to published work, class projects, or your personal blog/Substack.",
    "Emphasize speed, accuracy, and platform versatility. Newsrooms want multimedia-capable journalists who can write, shoot, edit, and post.",
  ],
};

function App() {
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [selectedField, setSelectedField] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [result, setResult] = useState(null);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const [view, setView] = useState("select");
  const resultsRef = useRef(null);

  const courseEntries = Object.entries(SKILL_MAP);
  const filteredCourses = courseEntries.filter(([code]) => {
    const term = searchTerm.toLowerCase();
    return code.toLowerCase().replace(" ","").includes(term.replace(" ","")) || 
           code.toLowerCase().includes(term);
  });

  const toggleCourse = (code) => {
    setSelectedCourses(prev =>
      prev.includes(code) ? prev.filter(c => c !== code) : [...prev, code]
    );
  };

  const generateSkills = () => {
    if (selectedCourses.length === 0 || !selectedField) return;
    const bullets = [];
    selectedCourses.forEach(code => {
      const map = SKILL_MAP[code];
      if (!map) return;
      if (map.all) bullets.push(...map.all);
      if (map[selectedField]) {
        const fieldBullets = Array.isArray(map[selectedField]) ? map[selectedField] : [map[selectedField]];
        bullets.push(...fieldBullets);
      }
    });
    // Deduplicate and limit
    const unique = [...new Set(bullets)];
    const limited = unique.length > 14 ? unique.slice(0, 14) : unique;
    setResult({
      summary: FIELD_SUMMARIES[selectedField],
      bullets: limited,
      tips: FIELD_TIPS[selectedField],
    });
    setView("results");
  };

  const copyBullet = (text, index) => {
    navigator.clipboard.writeText("• " + text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  const copyAll = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.bullets.map(b => "• " + b).join("\n"));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const reset = () => { setResult(null); setView("select"); };

  const switchField = (fieldId) => {
    setSelectedField(fieldId);
    // Regenerate immediately
    const bullets = [];
    selectedCourses.forEach(code => {
      const map = SKILL_MAP[code];
      if (!map) return;
      if (map.all) bullets.push(...map.all);
      if (map[fieldId]) {
        const fieldBullets = Array.isArray(map[fieldId]) ? map[fieldId] : [map[fieldId]];
        bullets.push(...fieldBullets);
      }
    });
    const unique = [...new Set(bullets)];
    const limited = unique.length > 14 ? unique.slice(0, 14) : unique;
    setResult({
      summary: FIELD_SUMMARIES[fieldId],
      bullets: limited,
      tips: FIELD_TIPS[fieldId],
    });
  };

  useEffect(() => {
    if (view === "results" && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [view, result]);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(175deg, #0B2545 0%, #13315C 40%, #134074 70%, #0B2545 100%)",
      fontFamily: "'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif",
      color: "#E8E8E8",
    }}>
      <div style={{
        position: "fixed", inset: 0, opacity: 0.03, pointerEvents: "none",
        backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
        backgroundSize: "32px 32px",
      }} />

      <header style={{
        padding: "32px 24px 24px", textAlign: "center",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}>
        <div style={{
          fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase",
          color: "#8BBCE0", marginBottom: "8px", fontFamily: "'Trebuchet MS', Helvetica, sans-serif",
        }}>
          University of San Diego · Department of Communication
        </div>
        <h1 style={{
          fontSize: "clamp(24px, 5vw, 36px)", fontWeight: "400", margin: "0 0 8px",
          color: "#FFFFFF", lineHeight: 1.2,
        }}>
          Course → Résumé Translator
        </h1>
        <p style={{
          fontSize: "15px", color: "#8BBCE0", maxWidth: "520px", margin: "0 auto",
          lineHeight: 1.6, fontStyle: "italic",
        }}>
          Select your COMM courses and a career field to generate resume-ready skill bullets
        </p>
      </header>

      <main style={{ maxWidth: "720px", margin: "0 auto", padding: "24px 16px 80px" }}>

        {/* Step 1 */}
        <section style={{ marginBottom: "32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
            <div style={{
              width: "28px", height: "28px", borderRadius: "50%",
              background: selectedCourses.length > 0 ? "#3E8E7E" : "rgba(255,255,255,0.12)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "13px", fontFamily: "sans-serif", fontWeight: "700",
              color: selectedCourses.length > 0 ? "#fff" : "#8BBCE0", transition: "all 0.3s",
            }}>
              {selectedCourses.length > 0 ? "✓" : "1"}
            </div>
            <h2 style={{ fontSize: "18px", fontWeight: "400", margin: 0, color: "#D4E5F7" }}>
              Select your courses
              {selectedCourses.length > 0 && (
                <span style={{ fontSize: "13px", color: "#8BBCE0", marginLeft: "8px", fontFamily: "sans-serif" }}>
                  ({selectedCourses.length} selected)
                </span>
              )}
            </h2>
          </div>

          <div style={{ position: "relative", marginBottom: "12px" }}>
            <input
              type="text"
              placeholder="Search courses (e.g. 358, crisis, video)..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              style={{
                width: "100%", padding: "12px 16px 12px 40px",
                background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "8px", color: "#E8E8E8", fontSize: "14px",
                fontFamily: "inherit", outline: "none", boxSizing: "border-box",
              }}
              onFocus={e => e.target.style.borderColor = "rgba(139,188,224,0.4)"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.12)"}
            />
            <span style={{
              position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)",
              fontSize: "16px", opacity: 0.5,
            }}>🔍</span>
          </div>

          {selectedCourses.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "12px" }}>
              {selectedCourses.map(code => (
                <button key={code} onClick={() => toggleCourse(code)} style={{
                  padding: "4px 10px 4px 8px", background: "rgba(62,142,126,0.25)",
                  border: "1px solid rgba(62,142,126,0.5)", borderRadius: "20px",
                  color: "#8FD8C8", fontSize: "12px", cursor: "pointer", fontFamily: "sans-serif",
                  display: "flex", alignItems: "center", gap: "4px",
                }}>
                  {code} <span style={{ fontSize: "10px", opacity: 0.7 }}>✕</span>
                </button>
              ))}
              <button onClick={() => setSelectedCourses([])} style={{
                padding: "4px 10px", background: "transparent",
                border: "1px solid rgba(255,255,255,0.15)", borderRadius: "20px",
                color: "#8BBCE0", fontSize: "12px", cursor: "pointer", fontFamily: "sans-serif",
              }}>Clear all</button>
            </div>
          )}

          <div style={{
            maxHeight: "320px", overflowY: "auto", borderRadius: "10px",
            border: "1px solid rgba(255,255,255,0.08)", background: "rgba(0,0,0,0.15)",
          }}>
            {filteredCourses.map(([code]) => {
              const isSelected = selectedCourses.includes(code);
              return (
                <button key={code} onClick={() => toggleCourse(code)} style={{
                  width: "100%", padding: "12px 16px",
                  background: isSelected ? "rgba(62,142,126,0.12)" : "transparent",
                  border: "none", borderBottom: "1px solid rgba(255,255,255,0.05)",
                  cursor: "pointer", textAlign: "left", display: "flex", gap: "12px", alignItems: "flex-start",
                }}
                  onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
                  onMouseLeave={e => { if (!isSelected) e.currentTarget.style.background = isSelected ? "rgba(62,142,126,0.12)" : "transparent"; }}
                >
                  <div style={{
                    width: "20px", height: "20px", borderRadius: "4px", flexShrink: 0, marginTop: "1px",
                    border: isSelected ? "2px solid #3E8E7E" : "2px solid rgba(255,255,255,0.2)",
                    background: isSelected ? "#3E8E7E" : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "12px", color: "#fff", transition: "all 0.15s",
                  }}>{isSelected && "✓"}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <span style={{
                      fontSize: "12px", color: "#8BBCE0", fontFamily: "'Trebuchet MS', sans-serif",
                      fontWeight: "700", letterSpacing: "0.5px", marginRight: "8px",
                    }}>{code}</span>
                    <span style={{ fontSize: "14px", color: isSelected ? "#D4E5F7" : "#B0C4D8" }}>
                      {SKILL_MAP[code]?.title || code}
                    </span>
                  </div>
                </button>
              );
            })}
            {filteredCourses.length === 0 && (
              <div style={{ padding: "24px", textAlign: "center", color: "#8BBCE0", fontSize: "14px" }}>
                No courses match "{searchTerm}"
              </div>
            )}
          </div>
        </section>

        {/* Step 2 */}
        <section style={{ marginBottom: "32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
            <div style={{
              width: "28px", height: "28px", borderRadius: "50%",
              background: selectedField ? "#3E8E7E" : "rgba(255,255,255,0.12)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "13px", fontFamily: "sans-serif", fontWeight: "700",
              color: selectedField ? "#fff" : "#8BBCE0", transition: "all 0.3s",
            }}>{selectedField ? "✓" : "2"}</div>
            <h2 style={{ fontSize: "18px", fontWeight: "400", margin: 0, color: "#D4E5F7" }}>
              Choose your target field
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "8px" }}>
            {CAREER_FIELDS.map(field => {
              const isActive = selectedField === field.id;
              return (
                <button key={field.id} onClick={() => setSelectedField(isActive ? null : field.id)} style={{
                  padding: "14px 12px", borderRadius: "10px", cursor: "pointer",
                  background: isActive ? "rgba(62,142,126,0.2)" : "rgba(255,255,255,0.05)",
                  border: isActive ? "1.5px solid rgba(62,142,126,0.6)" : "1.5px solid rgba(255,255,255,0.1)",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", transition: "all 0.2s",
                }}>
                  <span style={{ fontSize: "22px" }}>{field.icon}</span>
                  <span style={{
                    fontSize: "12px", color: isActive ? "#8FD8C8" : "#B0C4D8",
                    fontFamily: "'Trebuchet MS', sans-serif", fontWeight: "600", letterSpacing: "0.3px",
                  }}>{field.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Generate */}
        <button onClick={generateSkills}
          disabled={selectedCourses.length === 0 || !selectedField}
          style={{
            width: "100%", padding: "16px", borderRadius: "10px", cursor: "pointer",
            background: (selectedCourses.length > 0 && selectedField)
              ? "linear-gradient(135deg, #3E8E7E, #2D7A6B)" : "rgba(255,255,255,0.06)",
            border: "none", fontSize: "16px", fontFamily: "inherit",
            color: (selectedCourses.length > 0 && selectedField) ? "#fff" : "#6B8BA4",
            fontWeight: "600", letterSpacing: "0.5px", transition: "all 0.3s",
            boxShadow: (selectedCourses.length > 0 && selectedField)
              ? "0 4px 20px rgba(62,142,126,0.3)" : "none",
          }}
        >Generate Resume Skills →</button>

        {/* Results */}
        {result && view === "results" && (
          <section ref={resultsRef} style={{ marginTop: "32px", animation: "fadeIn 0.5s ease" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h2 style={{ fontSize: "20px", fontWeight: "400", margin: 0, color: "#D4E5F7" }}>
                Your Resume Skills
              </h2>
              <button onClick={reset} style={{
                padding: "6px 14px", background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)", borderRadius: "6px",
                color: "#8BBCE0", fontSize: "12px", cursor: "pointer", fontFamily: "sans-serif",
              }}>← Start over</button>
            </div>

            <div style={{
              padding: "16px 20px", borderRadius: "10px", marginBottom: "16px",
              background: "rgba(62,142,126,0.1)", border: "1px solid rgba(62,142,126,0.25)",
            }}>
              <p style={{ margin: 0, fontSize: "15px", lineHeight: 1.6, color: "#C8E6DC", fontStyle: "italic" }}>
                {result.summary}
              </p>
            </div>

            <div style={{
              background: "rgba(0,0,0,0.2)", borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.08)", overflow: "hidden",
            }}>
              <div style={{
                padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.08)",
                display: "flex", justifyContent: "space-between", alignItems: "center",
              }}>
                <span style={{ fontSize: "12px", color: "#8BBCE0", fontFamily: "sans-serif", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase" }}>
                  Bullet Points · {result.bullets.length} skills
                </span>
                <button onClick={copyAll} style={{
                  padding: "5px 12px", background: copiedAll ? "rgba(62,142,126,0.3)" : "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)", borderRadius: "5px",
                  color: copiedAll ? "#8FD8C8" : "#8BBCE0", fontSize: "11px", cursor: "pointer",
                  fontFamily: "sans-serif", transition: "all 0.2s",
                }}>{copiedAll ? "✓ Copied all!" : "Copy all"}</button>
              </div>

              {result.bullets.map((bullet, i) => (
                <div key={i} onClick={() => copyBullet(bullet, i)} style={{
                  padding: "14px 16px", cursor: "pointer",
                  borderBottom: i < result.bullets.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                  display: "flex", gap: "12px", alignItems: "flex-start", transition: "background 0.15s",
                  background: copiedIndex === i ? "rgba(62,142,126,0.1)" : "transparent",
                }}
                  onMouseEnter={e => { if (copiedIndex !== i) e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
                  onMouseLeave={e => { if (copiedIndex !== i) e.currentTarget.style.background = "transparent"; }}
                >
                  <span style={{ color: "#3E8E7E", fontSize: "8px", marginTop: "6px", flexShrink: 0 }}>●</span>
                  <span style={{
                    fontSize: "14px", lineHeight: 1.65, color: "#D4E5F7", flex: 1,
                    fontFamily: "'Trebuchet MS', Helvetica, sans-serif",
                  }}>{bullet}</span>
                  <span style={{
                    fontSize: "11px", color: copiedIndex === i ? "#8FD8C8" : "#6B8BA4",
                    flexShrink: 0, marginTop: "3px", fontFamily: "sans-serif",
                  }}>{copiedIndex === i ? "✓" : "copy"}</span>
                </div>
              ))}
            </div>

            {result.tips && (
              <div style={{
                marginTop: "16px", padding: "16px 20px", borderRadius: "10px",
                background: "rgba(139,188,224,0.08)", border: "1px solid rgba(139,188,224,0.15)",
              }}>
                <div style={{
                  fontSize: "12px", color: "#8BBCE0", fontFamily: "sans-serif",
                  fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "10px",
                }}>💡 Pro Tips</div>
                {result.tips.map((tip, i) => (
                  <p key={i} style={{
                    margin: i === result.tips.length - 1 ? 0 : "0 0 8px",
                    fontSize: "13px", lineHeight: 1.6, color: "#B0C4D8",
                    fontFamily: "'Trebuchet MS', sans-serif",
                  }}>{tip}</p>
                ))}
              </div>
            )}

            <div style={{
              marginTop: "24px", textAlign: "center", padding: "20px",
              borderRadius: "10px", background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}>
              <p style={{ margin: "0 0 12px", fontSize: "14px", color: "#8BBCE0" }}>
                Try another career field with the same courses?
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", justifyContent: "center" }}>
                {CAREER_FIELDS.filter(f => f.id !== selectedField).map(field => (
                  <button key={field.id} onClick={() => switchField(field.id)} style={{
                    padding: "6px 14px", background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.15)", borderRadius: "20px",
                    color: "#B0C4D8", fontSize: "12px", cursor: "pointer", fontFamily: "sans-serif",
                  }}>{field.icon} {field.label}</button>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <footer style={{
        textAlign: "center", padding: "20px", borderTop: "1px solid rgba(255,255,255,0.06)",
        fontSize: "11px", color: "rgba(139,188,224,0.5)", fontFamily: "sans-serif",
      }}>
        Built for USD Communication students · No login required · Works offline
      </footer>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 3px; }
        button:focus-visible { outline: 2px solid #8BBCE0; outline-offset: 2px; }
      `}</style>
    </div>
  );
}

export default App;
