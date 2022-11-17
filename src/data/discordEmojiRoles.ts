import { RoleData } from '@/types'

export const locationRoles: RoleData = [
    {
        name: 'N. America',
        emojiId: '897088570433626143',
        roleId: '1042526712421945484',
    },
    {
        name: 'S. America',
        emojiId: '897088597491068940',
        roleId: '1042526759981166652',
    },
    {
        name: 'Europe',
        emojiId: '897088619800588299',
        roleId: '940310282796929115',
    },
    {
        name: 'Middle East & Africa',
        emojiId: '897088641581588540',
        roleId: '940310229399253102',
    },
    {
        name: 'Asia',
        emojiId: '897088655666077716',
        roleId: '940310314992414741',
    },
    {
        name: 'Oceania',
        emojiId: '897088665598177310',
        roleId: '940310384156500008',
    },
]
export const academicLevelRoles: RoleData = [
    {
        name: 'Middle School',
        emojiId: '897088756547481670',
        roleId: '940310422358220810',
    },
    {
        name: 'High School',
        emojiId: '897088768312500254',
        roleId: '940310452695609448',
    },
    {
        name: 'Undergraduate/Bachelors',
        emojiId: '897088781134479431',
        roleId: '940310474371776602',
    },
    {
        name: 'Graduate/Masters/PhD',
        emojiId: '897088796397547520',
        roleId: '940310494315708453',
    },
    {
        name: 'Other (i.e. no longer a student)',
        emojiId: '897209078307237918',
        roleId: '940310532932648970',
    },
]

// AdvancedPlacementPalace
// TestPrepPalace
// GcseAlevelLibrary
// IBStudyHall
// EngineeringRoom
// ArtDesignStudio
// EconBusinessBoardroom
// LitHumanitiesLibrary
// HistoryPoliticsLibrary
// MathWizards
// PsychStudyhall
// ChemClassroom
// BioLab
// CodersDojo
// MDtoBe
// LawyersLibrary
// A chill space to meet & hang out with other CompSci students, devs and builders!
// A chill space to hang and study with other pre-med & med students ⛑🩺
// A private study space for AP students to meet & achieve their goals together!
// A chill study space to meet and study with other PSAT, SAT & ACT students!
// A chill study space to meet and study with other GCSE/iGCSE & A-Level students!
// A chill study space to meet and study with other IB students from around the world!
// A chill study space to meet and study with other engineering students!
// A chill study space for artists, architects, designers & creatives!
// A chill study space for economics, accounting & business students!
// A chill study space for literature, humanities & social sciences students!
// A chill study space to meet and study with other math, physics & stats students!
// A chill space to meet, discuss and study with other psychology students!
// A chill space to meet and study with other bio students!
// A chill space to meet and study with other History, PoliSci & IR students!
// A chill study space for law students to meet, discuss and study together!
// A chill space to meet and study with other chemistry students!

export const subjectRoles: RoleData = [
    {
        name: 'Medicine',
        emojiId: '⛑️',
        roleId: '940311014010929152',
        associatedChannelId: '1042504419553587281',
        associatedRoomName: 'MDs to Be 🏥',
        associatedRoomDescription:
            'A chill space to hang and study with other pre-med & med students ⛑🩺',
        associatedRoomLink: 'https://studyverse.live/MDtoBe',
    },
    {
        name: 'Law',
        emojiId: '🧑‍⚖️',
        roleId: '940310969513570324',
        associatedChannelId: '1042562587071631370',
        associatedRoomName: "The Lawyer's Library 🧑‍⚖️📚",
        associatedRoomDescription:
            'A chill study space for law students to meet, discuss and study together!',
        associatedRoomLink: 'https://studyverse.live/LawyersLibrary',
    },
    {
        name: 'Computer Science',
        emojiId: '💻',
        roleId: '940311069606428753',
        associatedChannelId: '1042562990576255066',
        associatedRoomName: "The Coder's Dojo 🧑🏽‍💻",
        associatedRoomDescription:
            'A chill space to meet & hang out with other CompSci students, devs and builders!',
        associatedRoomLink: 'https://studyverse.live/CodersDojo',
    },
    {
        name: 'Biology',
        emojiId: '🧬',
        roleId: '1042577799396999218',
        associatedChannelId: '1042563558724083792',
        associatedRoomName: 'The Bio Laboratory 🔬🧬',
        associatedRoomDescription:
            'A chill space to meet and study with other bio students!',
        associatedRoomLink: 'https://studyverse.live/BioLab',
    },
    {
        name: 'Chemistry',
        emojiId: '🧪',
        roleId: '1042577817600262225',
        associatedChannelId: '1042563708473323610',
        associatedRoomName: 'The Chemistry Classroom 🧪⚛️',
        associatedRoomDescription:
            'A chill space to meet and study with other chemistry students!',
        associatedRoomLink: 'https://studyverse.live/ChemClassroom',
    },
    {
        name: 'Psychology',
        emojiId: '🧠',
        roleId: '1042577853524484116',
        associatedChannelId: '1042563796532723852',
        associatedRoomName: 'The Psychology Study Hall 🧠🧑‍⚕️️',
        associatedRoomDescription:
            'A chill space to meet, discuss and study with other psychology students!',
        associatedRoomLink: 'https://studyverse.live/PsychStudyhall',
    },
    {
        name: 'Math / Physics / Statistics',
        emojiId: '🧮',
        roleId: '940311030104485908',
        associatedChannelId: '1042563918675062795',
        associatedRoomName: 'Math Wizards 🧙‍♀️🧮',
        associatedRoomDescription:
            'A chill study space to meet and study with other math, physics & stats students!',
        associatedRoomLink: 'https://studyverse.live/MathWizards',
    },
    {
        name: 'History / Politics',
        emojiId: '👑',
        roleId: '940310982817902633',
        associatedChannelId: '1042564082949165156',
        associatedRoomName: 'The History & Politics Library 👑📚',
        associatedRoomDescription:
            'A chill space to meet and study with other History, PoliSci & IR students!',
        associatedRoomLink: 'https://studyverse.live/HistoryPoliticsLibrary',
    },
    {
        name: 'Literature / Humanities',
        emojiId: '📚',
        roleId: '940310852366655538',
        associatedChannelId: '1042564209864618074',
        associatedRoomName: 'The Literature & Humanities Library 📚',
        associatedRoomDescription:
            'A chill study space for literature, humanities & social sciences students!',
        associatedRoomLink: 'https://studyverse.live/LitHumanitiesLibrary',
    },
    {
        name: 'Economics / Business',
        emojiId: '💰',
        roleId: '940310894745911316',
        associatedChannelId: '1042564369621471383',
        associatedRoomName: 'The Econ & Business Boardroom 🤑💰',
        associatedRoomDescription:
            'A chill study space for economics, accounting & business students!',
        associatedRoomLink: 'https://studyverse.live/EconBusinessBoardroom',
    },
    {
        name: 'Art / Architecture / Design',
        emojiId: '🎨',
        roleId: '940310773383700551',
        associatedChannelId: '1042564535036416071',
        associatedRoomName: 'The Art & Design Studio 🎨️',
        associatedRoomDescription:
            'A chill study space for artists, architects, designers & creatives!',
        associatedRoomLink: 'https://studyverse.live/ArtDesignStudio',
    },
    {
        name: 'Engineering',
        emojiId: '👷',
        roleId: '1042874558639788082',
        associatedChannelId: '1042888099887325296',
        associatedRoomName: 'The Engineering Room 👷🏗',
        associatedRoomDescription:
            'A chill study space to meet and study with other engineering students!',
        associatedRoomLink: 'https://studyverse.live/EngineeringRoom',
    },
    {
        name: 'International Baccalaureate (IBs)',
        emojiId: '🌎',
        roleId: '1042578313618661426',
        associatedChannelId: '1042565857345286194',
        associatedRoomName: 'The IB Study Hall 🌎',
        associatedRoomDescription:
            'A chill study space to meet and study with other IB students from around the world!',
        associatedRoomLink: 'https://studyverse.live/IBStudyHall',
    },
    {
        name: 'GCSEs / A-Levels',
        emojiId: '🇬🇧',
        roleId: '1042578316449808455',
        associatedChannelId: '1042566042850971700',
        associatedRoomName: 'The GCSE & A-Level Library 📚🇬🇧',
        associatedRoomDescription:
            'A chill study space to meet and study with other GCSE/iGCSE & A-Level students!',
        associatedRoomLink: 'https://studyverse.live/GcseALevelLibrary',
    },
    {
        name: 'PSAT / SAT / ACT',
        emojiId: '🇺🇸',
        roleId: '1042578318672810124',
        associatedChannelId: '1042566181015539783',
        associatedRoomName: 'The Test Prep Palace 🏰📝',
        associatedRoomDescription:
            'A chill study space to meet and study with other PSAT, SAT & ACT students!',
        associatedRoomLink: 'https://studyverse.live/TestPrepPalace',
    },
    {
        name: 'Advanced Placements (APs)',
        emojiId: '🎓',
        roleId: '1042578346938216608',
        associatedChannelId: '1042566366122737746',
        associatedRoomName: 'The Advanced Placement Palace 🏰🤓',
        associatedRoomDescription:
            'A private study space for AP students to meet & achieve their goals together!',
        associatedRoomLink: 'https://studyverse.live/AdvancedPlacementPalace',
    },
]
