/* ICOR Focus, built from src/ by scripts/build.mjs. Edit src/, then run `npm run build`. */
'use strict';

/* ICOR kit: BEGIN. Written by node kit/sync.mjs from ICOR Objects; never edit between BEGIN and END: change kit/ in ICOR Objects, then sync. */
/* ICOR kit 1.15.0, copied from icor-for-life-objects/kit by kit/sync.mjs. Do not edit this copy: change kit/ in ICOR Objects, then sync. */
/* ICOR kit 1.15.0, plain JavaScript (ES2022), built from kit/index.ts by kit/build.mjs. Defines `var IcorKit` and nothing else. */
"use strict";
var IcorKit = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // kit/index.ts
  var index_exports = {};
  __export(index_exports, {
    AUTO_OPEN_KEY: () => AUTO_OPEN_KEY,
    AVATAR_EXTENSIONS: () => AVATAR_EXTENSIONS,
    AVATAR_SHAPES: () => AVATAR_SHAPES,
    BACKUP_ROOT: () => BACKUP_ROOT,
    BADGE_EDGE: () => BADGE_EDGE,
    BADGE_FALLBACK_ICON: () => BADGE_FALLBACK_ICON,
    BADGE_FILL: () => BADGE_FILL,
    BADGE_SIZES: () => BADGE_SIZES,
    BADGE_STATES: () => BADGE_STATES,
    CLAIM_ORDER: () => CLAIM_ORDER,
    CLICKABLE: () => CLICKABLE,
    CLICK_CARRY_MS: () => CLICK_CARRY_MS,
    CONNECT_FIELDS: () => CONNECT_FIELDS,
    CONNECT_STATES: () => CONNECT_STATES,
    CONTEXT_API: () => CONTEXT_API,
    CONTEXT_CLAIM_ORDER: () => CONTEXT_CLAIM_ORDER,
    CONTEXT_DAY_PART: () => CONTEXT_DAY_PART,
    CONTEXT_ICON: () => CONTEXT_ICON,
    CONTEXT_VIEW_TYPE: () => CONTEXT_VIEW_TYPE,
    DAILY_TYPE: () => DAILY_TYPE,
    DAY_PART: () => DAY_PART,
    DEFAULT_ENV_FILE: () => DEFAULT_ENV_FILE,
    DEFAULT_PALETTE: () => DEFAULT_PALETTE,
    EMPTY_WORDS: () => EMPTY_WORDS,
    FRESH_MAX_AGE: () => FRESH_MAX_AGE,
    FollowGate: () => FollowGate,
    GUARD_KEY: () => GUARD_KEY,
    GUARD_OWN_KEY: () => GUARD_OWN_KEY,
    HINTS_MAX: () => HINTS_MAX,
    IMAGE_FIELD: () => IMAGE_FIELD,
    KEYCHAIN_NAME: () => KEYCHAIN_NAME,
    KEYS_EVENT: () => KEYS_EVENT,
    KEYS_INFO: () => KEYS_INFO,
    LEGACY_FOLDERS: () => LEGACY_FOLDERS,
    MOST_USED_FALLBACK: () => MOST_USED_FALLBACK,
    MUST_CONNECT: () => MUST_CONNECT,
    NAV_CHANGED: () => NAV_CHANGED,
    NAV_KIND: () => NAV_KIND,
    NAV_SESSIONS_SHOWN: () => NAV_SESSIONS_SHOWN,
    NAV_VIEW_TYPE: () => NAV_VIEW_TYPE,
    PAPER_PALETTE: () => PAPER_PALETTE,
    PART_TITLES: () => PART_TITLES,
    PRESS_HOLD_MS: () => PRESS_HOLD_MS,
    PressHold: () => PressHold,
    RefreshQueue: () => RefreshQueue,
    SCHEMA_PATH: () => SCHEMA_PATH,
    SEARCH_TAB_CLASS: () => SEARCH_TAB_CLASS,
    SETTINGS_JARGON: () => SETTINGS_JARGON,
    SIDE_PARTS: () => SIDE_PARTS,
    STATUS_LABELS: () => STATUS_LABELS,
    STATUS_SHAPES: () => STATUS_SHAPES,
    SUITE_FILE: () => SUITE_FILE,
    WORK_STATES: () => WORK_STATES,
    advanced: () => advanced,
    advancedKey: () => advancedKey,
    appNavOpen: () => appNavOpen,
    autoOpenFrom: () => autoOpenFrom,
    avatarFile: () => avatarFile,
    avatarRadius: () => avatarRadius,
    avatarShapeIn: () => avatarShapeIn,
    avatarSrc: () => avatarSrc,
    backupPathFor: () => backupPathFor,
    banner: () => banner,
    barFor: () => barFor,
    chordCaps: () => chordCaps,
    chordOf: () => chordOf,
    claimWinner: () => claimWinner,
    clickKeyOf: () => clickKeyOf,
    closedDefaults: () => closedDefaults,
    compareVersions: () => compareVersions,
    confirmInPlace: () => confirmInPlace,
    connectBlock: () => connectBlock,
    contextApiOk: () => contextApiOk,
    contextAutoOpen: () => contextAutoOpen,
    contextEnter: () => contextEnter,
    contextHost: () => contextHost,
    contextHostWith: () => contextHostWith,
    contextPart: () => contextPart,
    contextPartWith: () => contextPartWith,
    contextRegistry: () => contextRegistry,
    contextSettingRow: () => contextSettingRow,
    coreDailyFolder: () => coreDailyFolder,
    coreDailyFormat: () => coreDailyFormat,
    crc32: () => crc32,
    dailyDateOfWith: () => dailyDateOfWith,
    dailyFolder: () => dailyFolder,
    dailyFolderIn: () => dailyFolderIn,
    dailySide: () => dailySide,
    dailySideWith: () => dailySideWith,
    datedName: () => datedName,
    dayPicker: () => dayPicker,
    defaultKeyStore: () => defaultKeyStore,
    defaultSchema: () => defaultSchema,
    docOf: () => docOf,
    drawIcon: () => drawIcon,
    duplicateSettingKeys: () => duplicateSettingKeys,
    empty: () => empty,
    emptyWords: () => emptyWords,
    foldOpen: () => foldOpen,
    folderChips: () => folderChips,
    folderIn: () => folderIn,
    folderOf: () => folderOf,
    folderPicker: () => folderPicker,
    folderVariants: () => folderVariants,
    freshHints: () => freshHints,
    freshNotes: () => freshNotes,
    freshPrune: () => freshPrune,
    frontPart: () => frontPart,
    group: () => group,
    guardDecision: () => guardDecision,
    guardHeading: () => guardHeading,
    hashText: () => hashText,
    header: () => header,
    hintsFor: () => hintsFor,
    hintsOf: () => hintsOf,
    hotkeyField: () => hotkeyField,
    iconIn: () => iconIn,
    imageLinkOf: () => imageLinkOf,
    info: () => info,
    isDailyName: () => isDailyName,
    isTemplatePath: () => isTemplatePath,
    isTemporaryName: () => isTemporaryName,
    isUntouched: () => isUntouched,
    jargonIn: () => jargonIn,
    keyHints: () => keyHints,
    keyStoreFrom: () => keyStoreFrom,
    keyStoreText: () => keyStoreText,
    keyTable: () => keyTable,
    keychainUsable: () => keychainUsable,
    keysRow: () => keysRow,
    kitDebug: () => kitDebug,
    kitFor: () => kitFor,
    kitGroup: () => kitGroup,
    kitHome: () => kitHome,
    kitMenu: () => kitMenu,
    kitNote: () => kitNote,
    kitObsidian: () => kitObsidian,
    kitQuiet: () => kitQuiet,
    kitRow: () => kitRow,
    kitSkeleton: () => kitSkeleton,
    kitStatus: () => kitStatus,
    kitToast: () => kitToast,
    kitUndo: () => kitUndo,
    kitVersion: () => kitVersion,
    landingRow: () => landingRow,
    link: () => link,
    list: () => list,
    loadSchema: () => loadSchema,
    localDay: () => localDay,
    madeEventsAfter: () => madeEventsAfter,
    mainWin: () => mainWin,
    matchClickKey: () => matchClickKey,
    mostUsedTypes: () => mostUsedTypes,
    nameSleepingTabs: () => nameSleepingTabs,
    navChanged: () => navChanged,
    navChildOk: () => navChildOk,
    navItemOf: () => navItemOf,
    navItemOk: () => navItemOk,
    navMarkerSession: () => navMarkerSession,
    navSessionMatches: () => navSessionMatches,
    navSessionOf: () => navSessionOf,
    navSessionOk: () => navSessionOk,
    navSessionsOrdered: () => navSessionsOrdered,
    navSessionsShown: () => navSessionsShown,
    navStateOfAll: () => navStateOfAll,
    newEl: () => newEl,
    newerKit: () => newerKit,
    nounOfTemporary: () => nounOfTemporary,
    nudgeOf: () => nudgeOf,
    numberField: () => numberField,
    numberIn: () => numberIn,
    objectAvatar: () => objectAvatar,
    obsidianTabButton: () => obsidianTabButton,
    onKeyStoreChange: () => onKeyStoreChange,
    onSchemaChange: () => onSchemaChange,
    openDecision: () => openDecision,
    openObsidianTab: () => openObsidianTab,
    openSettings: () => openSettings,
    optionalNow: () => optionalNow,
    outranks: () => outranks,
    ownBackupPath: () => ownBackupPath,
    ownData: () => ownData,
    paletteIn: () => paletteIn,
    parseSchema: () => parseSchema,
    parseTime: () => parseTime,
    partsFor: () => partsFor,
    pendingChanges: () => pendingChanges,
    pickFolder: () => pickFolder,
    quickFieldsOf: () => quickFieldsOf,
    rangeText: () => rangeText,
    readKeyStore: () => readKeyStore,
    readState: () => readState,
    registerHeaderHook: () => registerHeaderHook,
    releaseNotesUrl: () => releaseNotesUrl,
    safeName: () => safeName,
    safeVaultPath: () => safeVaultPath,
    sameFollow: () => sameFollow,
    schemaOf: () => schemaOf,
    schemaSource: () => schemaSource,
    searchDefinition: () => searchDefinition,
    searchRowsOnce: () => searchRowsOnce,
    searchableSettings: () => searchableSettings,
    secretField: () => secretField,
    segFits: () => segFits,
    segKeyTip: () => segKeyTip,
    segStep: () => segStep,
    segmentStep: () => segmentStep,
    segmented: () => segmented,
    segmentedControl: () => segmentedControl,
    select: () => select,
    setContextAutoOpen: () => setContextAutoOpen,
    setHints: () => setHints,
    setRow: () => setRow,
    settingKey: () => settingKey,
    settingsPage: () => settingsPage,
    sideGroup: () => sideGroup,
    sideMenu: () => sideMenu,
    sideNote: () => sideNote,
    sideRow: () => sideRow,
    sideSkeleton: () => sideSkeleton,
    sideToast: () => sideToast,
    sideUndo: () => sideUndo,
    slugify: () => slugify,
    stageIn: () => stageIn,
    stageOfFolder: () => stageOfFolder,
    statusGlyph: () => statusGlyph,
    stepIndex: () => stepIndex,
    subjectName: () => subjectName,
    takenName: () => takenName,
    timeRange: () => timeRange,
    tip: () => tip,
    tipPlace: () => tipPlace,
    todayKey: () => todayKey,
    toggleRow: () => toggleRow,
    typeBadge: () => typeBadge,
    typeBadgeLook: () => typeBadgeLook,
    typeColor: () => typeColor,
    typeColorIn: () => typeColorIn,
    typeOf: () => typeOf,
    untitledDated: () => untitledDated,
    untitledName: () => untitledName,
    unzipStore: () => unzipStore,
    updateGuard: () => updateGuard,
    useObsidian: () => useObsidian,
    vaultFolders: () => vaultFolders,
    versionKey: () => versionKey,
    viewKindOf: () => viewKindOf,
    watchSchema: () => watchSchema,
    winOf: () => winOf,
    withRecord: () => withRecord,
    workStateOf: () => workStateOf,
    writeKeyStore: () => writeKeyStore,
    zipStore: () => zipStore
  });

  // kit/default-schema.ts
  var DEFAULT_SCHEMA = {
    "$comment": "The structure of an ICOR for Life folder: every type of note, where it lives, its fields, the values a field allows and which types its links point to. Plugins, scripts, skills and any AI read this one file. Change the structure here first. Colours: a type's `color` names a key of `palette`; a folder wears its stage's colour, and a type's own folder (its `folder`) wears its type's colour. A type's `labels` gives the words shown for a field's values (a project's `status: active` reads Started); `optional_when` names a required field a note may leave empty while another field has one of the listed values (a draft project may have no goal yet). A type's `quick` lists the fields shown while writing, two or three at most: the properties ICOR Objects offers on an object made inline in a note, the rest stay in the Properties panel. `shared` names the fields any type may carry without listing them: `from` links to the note an object was made in (a line of a daily note turned into an object), written by ICOR Objects, never required. A person's or company's `image` links to a picture in 10 Files/Images (their photo, a logo): ICOR Objects and the other plugins show it as the note's avatar wherever its type's icon would be (round for a person, a rounded square for a company); without one they show the type's icon.",
    "schema": 1,
    "common": [
      "type",
      "created",
      "tags"
    ],
    "shared": [
      "from"
    ],
    "folders": {
      "00 Inbox": "scans (Scanner Inbox/) and anything not yet sorted",
      "01 Daily Notes": "your raw writing: one note a day and quick scratch notes; never edited by an AI",
      "02 Journal": "your journal entries, by date",
      "03 My Life": "the map of your life: Key Elements, Goals, Projects, Topics, Habits",
      "04 Notes": "your knowledge: ideas, outlines, drafts, documents, meetings, highlights",
      "05 Contacts": "people and companies",
      "06 Sources": "what others made: one source note per book, article, video, podcast, post or paper, with your highlights",
      "07 Planner": "tasks synced from your task apps by the Planner plugin",
      "08 Workbench": "work in progress: one dated folder per piece of work, anything goes inside; finished work moves to Done/",
      "09 AI": "your AI's own folder: how it works here (Skills/), what it learned (Memory.md), what it did (Log/), the weekly reviews (Reviews/), your bots (Bots/) and every conversation (Conversations/)",
      "10 Files": "files only (Images/, Videos/, Audio/, Documents/, by extension as `files` says), embedded from notes",
      "11 Databases": "Objects.base (every object, a view per type), and data too large or row-shaped for notes; no notes"
    },
    "files": {
      "$comment": "Where a file goes inside 10 Files, by its extension. An AI, the guard (_System/Tools/guard-paths.py) and the ICOR Objects plugin all follow this map; a file whose extension is not here goes to 00 Inbox.",
      "Images": {
        "what": "pictures, screenshots, photos, drawings",
        "extensions": [
          "png",
          "jpg",
          "jpeg",
          "gif",
          "webp",
          "heic",
          "heif",
          "avif",
          "svg",
          "bmp",
          "tif",
          "tiff"
        ]
      },
      "Videos": {
        "what": "screen recordings, clips you filmed, recordings of calls and talks",
        "extensions": [
          "mp4",
          "mov",
          "m4v",
          "webm",
          "mkv",
          "avi"
        ]
      },
      "Audio": {
        "what": "voice memos, recordings, sounds",
        "extensions": [
          "mp3",
          "m4a",
          "wav",
          "aac",
          "flac",
          "ogg",
          "opus",
          "aif",
          "aiff",
          "caf"
        ]
      },
      "Documents": {
        "what": "PDFs, office files, e-books, spreadsheets you keep",
        "extensions": [
          "pdf",
          "doc",
          "docx",
          "xls",
          "xlsx",
          "ppt",
          "pptx",
          "odt",
          "ods",
          "odp",
          "rtf",
          "pages",
          "numbers",
          "key",
          "epub",
          "txt",
          "csv"
        ]
      }
    },
    "stages": {
      "input": {
        "label": "Input",
        "color": "#5271FC",
        "folders": [
          "00 Inbox",
          "01 Daily Notes",
          "02 Journal"
        ]
      },
      "control": {
        "label": "Control",
        "color": "#52F49A",
        "folders": [
          "03 My Life",
          "04 Notes",
          "05 Contacts",
          "06 Sources",
          "10 Files",
          "11 Databases"
        ]
      },
      "output": {
        "label": "Output",
        "color": "#FD63FF",
        "folders": [
          "07 Planner",
          "08 Workbench"
        ]
      },
      "refine": {
        "label": "Refine",
        "color": "#F8A73E",
        "folders": [
          "09 AI"
        ],
        "about": "09 AI: what your AI did (Log), what it learned (Memory.md) and the weekly reviews (Reviews); the plugins (ICOR Agents, Connect, Focus) refine too"
      }
    },
    "palette": {
      "input": "#5271FC",
      "control": "#52F49A",
      "output": "#FD63FF",
      "refine": "#F8A73E",
      "teams": "#8863F3"
    },
    "my_life": [
      "key-element",
      "goal",
      "project",
      "topic",
      "habit"
    ],
    "worlds": {
      "inner": "04 Notes",
      "outer": "06 Sources"
    },
    "types": {
      "capture": {
        "label": "Capture",
        "description": "Older clips from the Outer World inbox, before sources had their own room.",
        "folder": "00 Inbox/Outer World",
        "template": null,
        "icon": "inbox",
        "color": "input",
        "owner": "you",
        "required": [
          "captured",
          "source_url"
        ],
        "fields": [
          "author",
          "captured",
          "created",
          "my_thought",
          "processed",
          "processed_into",
          "processed_summary",
          "published",
          "source_url",
          "tags"
        ],
        "values": {},
        "links": {}
      },
      "company": {
        "label": "Company",
        "description": "One company or organisation.",
        "folder": "05 Contacts/Companies",
        "template": "company.md",
        "icon": "building-2",
        "color": "control",
        "owner": "you",
        "required": [
          "name"
        ],
        "fields": [
          "created",
          "industry",
          "name",
          "image",
          "people",
          "tags",
          "website",
          "location"
        ],
        "quick": [
          "people",
          "industry"
        ],
        "values": {},
        "links": {
          "people": {
            "to": "person",
            "many": true
          }
        }
      },
      "document": {
        "label": "Document",
        "description": "A note with a file attached (a contract, an invoice, an ID); the file lives in 10 Files/Documents.",
        "folder": "04 Notes",
        "template": "document.md",
        "icon": "file-badge",
        "color": "control",
        "owner": "you",
        "required": [
          "doc_type",
          "source_file"
        ],
        "fields": [
          "amount",
          "companies",
          "created",
          "currency",
          "doc_type",
          "expiry_date",
          "issued_on",
          "key_elements",
          "people",
          "preview_image",
          "processed",
          "processed_into",
          "processed_summary",
          "projects",
          "source_file",
          "tags",
          "topics"
        ],
        "quick": [
          "doc_type",
          "people",
          "projects"
        ],
        "values": {
          "doc_type": [
            "contract",
            "invoice",
            "receipt",
            "id",
            "certificate",
            "statement",
            "letter",
            "manual",
            "other",
            "report"
          ]
        },
        "links": {
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          },
          "people": {
            "to": "person",
            "many": true
          },
          "companies": {
            "to": "company",
            "many": true
          }
        }
      },
      "video": {
        "label": "Video",
        "description": "A video you keep: a screen recording, a clip you filmed, a recording of a call or a talk. The file lives in 10 Files/Videos; this note says what it is, when it was recorded and who and what it is about, and links to the file in source_file. A video someone else published (a YouTube video, a course lesson) is a source in 06 Sources instead.",
        "folder": "04 Notes/Videos",
        "template": "video.md",
        "icon": "film",
        "color": "control",
        "owner": "you",
        "required": [
          "video_type",
          "source_file"
        ],
        "fields": [
          "created",
          "video_type",
          "source_file",
          "recorded_on",
          "duration",
          "preview_image",
          "people",
          "companies",
          "projects",
          "key_elements",
          "topics",
          "tags"
        ],
        "quick": [
          "video_type",
          "people",
          "projects"
        ],
        "values": {
          "video_type": [
            "screen-recording",
            "clip",
            "call",
            "talk",
            "tutorial",
            "other"
          ]
        },
        "links": {
          "people": {
            "to": "person",
            "many": true
          },
          "companies": {
            "to": "company",
            "many": true
          },
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          }
        }
      },
      "artifact": {
        "label": "Artifact",
        "description": "A page a bot made on request: a dashboard, a small website, a mockup, an explainer or a chart. One self-contained page (CSS and JavaScript inline, nothing from the web) in a folder with its note; the note says what it is for and links to what it serves. It opens in the system browser. Only the pieces worth keeping are filed here; a throwaway mockup stays in the Workbench.",
        "folder": "04 Notes/Artifacts",
        "template": "artifact.md",
        "icon": "app-window",
        "color": "control",
        "owner": "ai",
        "required": [
          "artifact_type",
          "entry"
        ],
        "fields": [
          "created",
          "artifact_type",
          "entry",
          "made_by",
          "version",
          "status",
          "projects",
          "key_elements",
          "topics",
          "preview_image",
          "tags"
        ],
        "values": {
          "artifact_type": [
            "dashboard",
            "website",
            "mockup",
            "explainer",
            "chart",
            "other"
          ],
          "status": [
            "draft",
            "final",
            "retired"
          ]
        },
        "links": {
          "made_by": {
            "to": "bot",
            "many": false
          },
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          }
        },
        "path": "<Title>/<Title>.md"
      },
      "handwriting": {
        "label": "Handwritten note",
        "description": "Something you wrote or drew by hand in ICOR Handwriting: a notebook page or a canvas. It lands in 00 Inbox and waits to be processed, by hand or by your AI (the text goes under ## AI Expansion, your strokes stay as they are), then it is linked as context or archived here. The strokes are an SVG in 10 Files/Images/Handwriting.",
        "folder": "04 Notes/Handwriting",
        "template": "handwriting.md",
        "icon": "pen-line",
        "color": "input",
        "owner": "you",
        "required": [
          "ink_file",
          "ink_mode"
        ],
        "fields": [
          "created",
          "ink_file",
          "ink_mode",
          "key_elements",
          "paper",
          "paper_size",
          "people",
          "processed",
          "processed_into",
          "processed_summary",
          "projects",
          "tags",
          "topics"
        ],
        "quick": [
          "projects",
          "topics"
        ],
        "values": {
          "ink_mode": [
            "notebook",
            "canvas"
          ],
          "paper": [
            "blank",
            "lines",
            "grid",
            "dots",
            "margin",
            "cornell",
            "isometric",
            "music"
          ]
        },
        "links": {
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          },
          "people": {
            "to": "person",
            "many": true
          }
        }
      },
      "goal": {
        "label": "Goal",
        "description": "An outcome you want, anchored in one of your Key Elements and carried by Projects and Habits.",
        "folder": "03 My Life/Goals",
        "template": "goal.md",
        "icon": "target",
        "color": "refine",
        "owner": "you",
        "required": [
          "status"
        ],
        "fields": [
          "created",
          "key_elements",
          "status",
          "tags",
          "target_date"
        ],
        "quick": [
          "key_elements",
          "target_date"
        ],
        "values": {
          "status": [
            "not-achieved",
            "achieved"
          ]
        },
        "links": {
          "key_elements": {
            "to": "key-element",
            "many": true
          }
        }
      },
      "habit": {
        "label": "Habit",
        "description": "A recurring rhythm with a cadence that carries your Goals. What you know about it lives here: why it matters, what counts as done, how it is going. Its check-ins are in the note too: the Check-ins table at its end, a row a day, newest first, which the Planner adds to.",
        "folder": "03 My Life/Habits",
        "template": "habit.md",
        "icon": "repeat",
        "color": "output",
        "owner": "you",
        "required": [],
        "fields": [
          "cadence",
          "cadence_days",
          "created",
          "goals",
          "key_elements",
          "month_day",
          "name",
          "started_on",
          "status",
          "tags"
        ],
        "quick": [
          "cadence",
          "goals"
        ],
        "values": {
          "status": [
            "active",
            "paused",
            "abandoned"
          ],
          "cadence": [
            "daily",
            "weekdays",
            "weekly",
            "monthly"
          ],
          "cadence_days": [
            "mon",
            "tue",
            "wed",
            "thu",
            "fri",
            "sat",
            "sun"
          ]
        },
        "links": {
          "goals": {
            "to": "goal",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          }
        }
      },
      "icor-reflection": {
        "label": "Icor reflection",
        "description": "",
        "folder": null,
        "template": null,
        "icon": null,
        "color": "control",
        "owner": "plugin",
        "required": [
          "category",
          "myicor_id",
          "reflected_at"
        ],
        "fields": [
          "category",
          "created",
          "myicor_id",
          "pinned",
          "quality_score",
          "reflected_at",
          "synced_at",
          "tags"
        ],
        "values": {},
        "links": {}
      },
      "journal": {
        "label": "Journal",
        "description": "Something that happened or was thought, written on purpose, with a date: interaction, note, thought or milestone.",
        "folder": "02 Journal",
        "template": "journal.md",
        "icon": "book-heart",
        "color": "input",
        "owner": "you",
        "required": [
          "date",
          "journal_type"
        ],
        "fields": [
          "title",
          "created",
          "date",
          "journal_type",
          "key_element",
          "linked_people",
          "linked_projects",
          "linked_topics",
          "mood",
          "pinned",
          "source",
          "tags"
        ],
        "quick": [
          "key_element",
          "linked_people",
          "journal_type"
        ],
        "values": {
          "journal_type": [
            "interaction",
            "note",
            "thought",
            "milestone"
          ],
          "mood": [
            "Great",
            "Good",
            "Okay",
            "Low",
            "Rough"
          ]
        },
        "links": {
          "linked_people": {
            "to": "person",
            "many": true
          },
          "linked_topics": {
            "to": "topic",
            "many": true
          },
          "linked_projects": {
            "to": "project",
            "many": true
          },
          "key_element": {
            "to": "key-element",
            "many": false
          }
        },
        "path": "YYYY/MM/YYYY-MM-DD_<slug>.md",
        "sections": [
          "## Original Text",
          "## AI Expansion"
        ]
      },
      "key-element": {
        "label": "Key Element",
        "description": "A big area of your life (Health, Family, Work, Finances).",
        "folder": "03 My Life/Key Elements",
        "template": "key-element.md",
        "icon": "gem",
        "color": "control",
        "owner": "you",
        "required": [],
        "fields": [
          "created",
          "goals",
          "people",
          "tags"
        ],
        "quick": [
          "goals",
          "people"
        ],
        "values": {},
        "links": {
          "people": {
            "to": "person",
            "many": true
          },
          "goals": {
            "to": "goal",
            "many": true
          }
        }
      },
      "note": {
        "label": "Note",
        "description": "Your knowledge about one subject: an idea, an outline, meeting notes, a draft. What someone else made is a source in 06 Sources.",
        "folder": "04 Notes",
        "template": "note.md",
        "icon": "file-text",
        "color": "control",
        "owner": "you",
        "required": [
          "note_type"
        ],
        "fields": [
          "ai_summary",
          "audio_retained",
          "companies",
          "created",
          "idea_status",
          "key_elements",
          "note_type",
          "people",
          "projects",
          "source_url",
          "tags",
          "topics",
          "transcribed_by",
          "transcript"
        ],
        "quick": [
          "projects",
          "topics"
        ],
        "values": {
          "note_type": [
            "idea",
            "outline",
            "meeting",
            "draft",
            "other"
          ],
          "idea_status": [
            "open",
            "promoted",
            "parked",
            "dropped"
          ]
        },
        "links": {
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          },
          "people": {
            "to": "person",
            "many": true
          },
          "companies": {
            "to": "company",
            "many": true
          }
        }
      },
      "pdf-highlight": {
        "label": "Pdf highlight",
        "description": "A passage you highlighted in a PDF, written by ICOR PDF Annotation into 04 Notes/Highlights. source_file links to the PDF; document links to the note that holds that PDF: a document in 04 Notes or a source in 06 Sources, whichever has the PDF in its source_file.",
        "folder": null,
        "template": null,
        "icon": null,
        "color": "control",
        "owner": "plugin",
        "required": [
          "anchor",
          "color",
          "created",
          "cssclasses",
          "highlight_id",
          "page",
          "rects",
          "source_file"
        ],
        "fields": [
          "anchor",
          "canvases",
          "color",
          "created",
          "cssclasses",
          "document",
          "highlight_id",
          "image",
          "linked_notes",
          "page",
          "quote",
          "rects",
          "selection",
          "source_file",
          "tags"
        ],
        "values": {
          "anchor": [
            "selection",
            "rect"
          ]
        },
        "links": {}
      },
      "person": {
        "label": "Person",
        "description": "One person you know: their properties (role, relation, email). The story lives in journal entries that link to them.",
        "folder": "05 Contacts/People",
        "template": "person.md",
        "icon": "user",
        "color": "control",
        "owner": "you",
        "required": [
          "name"
        ],
        "fields": [
          "aliases",
          "birthday",
          "companies",
          "created",
          "email",
          "last_contact",
          "name",
          "image",
          "next_action",
          "relation",
          "role",
          "tags",
          "phone",
          "location"
        ],
        "quick": [
          "companies",
          "relation"
        ],
        "values": {
          "relation": [
            "family",
            "partner",
            "friend",
            "colleague",
            "client",
            "member",
            "service-provider",
            "other"
          ]
        },
        "links": {
          "companies": {
            "to": "company",
            "many": true
          }
        }
      },
      "planner-item": {
        "label": "Task",
        "description": "One thing to do, as a note: your own tasks and the ones from your task apps. The Planner plans them on your week, shows each as a task page, and keeps the ones from other apps in step.",
        "folder": null,
        "template": null,
        "icon": "square-check",
        "color": "output",
        "owner": "plugin",
        "required": [
          "external_id",
          "priority",
          "source",
          "status",
          "title"
        ],
        "fields": [
          "created",
          "created_at",
          "done_at",
          "done_here",
          "done_local",
          "due",
          "due_string",
          "duration_minutes",
          "external_id",
          "kind",
          "last_completed_due",
          "linked_note",
          "occurrences",
          "parent_id",
          "planned_day",
          "planned_half",
          "planned_order",
          "priority",
          "recurring",
          "reopen_pending",
          "source",
          "source_status",
          "speedy_block",
          "status",
          "synced_at",
          "tags",
          "title",
          "url",
          "weekly_goal"
        ],
        "values": {
          "status": [
            "open",
            "done"
          ],
          "kind": [
            "task",
            "speedy"
          ]
        },
        "links": {}
      },
      "planner-routine": {
        "label": "Routine",
        "description": "A block of steps you do on set days at a set time, like a morning start. The Planner puts it on your days, ticks its steps and shows each routine as a page with a calendar of how it went.",
        "folder": null,
        "template": null,
        "icon": "list-checks",
        "color": "output",
        "owner": "plugin",
        "required": [
          "active",
          "end",
          "name",
          "routine_type",
          "start",
          "weekdays"
        ],
        "fields": [
          "active",
          "created",
          "created_at",
          "end",
          "name",
          "routine_type",
          "speedies",
          "start",
          "tags",
          "weekdays"
        ],
        "values": {
          "routine_type": [
            "morning",
            "afternoon",
            "evening"
          ],
          "active": [
            "true",
            "false"
          ],
          "speedies": [
            "true",
            "false"
          ]
        },
        "links": {}
      },
      "planner-week": {
        "label": "Planner week",
        "description": "",
        "folder": null,
        "template": null,
        "icon": null,
        "color": "output",
        "owner": "plugin",
        "required": [
          "week"
        ],
        "fields": [
          "created",
          "created_at",
          "tags",
          "week"
        ],
        "values": {},
        "links": {}
      },
      "project": {
        "label": "Project",
        "description": "Work with an end that serves a goal. Every project names its goal; a draft (an idea not started yet) may wait for one.",
        "folder": "03 My Life/Projects",
        "template": "project.md",
        "icon": "folder-kanban",
        "color": "teams",
        "owner": "you",
        "required": [
          "goal",
          "status"
        ],
        "fields": [
          "created",
          "end_date",
          "external_links",
          "focus_rank",
          "goal",
          "key_elements",
          "start_date",
          "status",
          "tags"
        ],
        "quick": [
          "goal",
          "key_elements"
        ],
        "values": {
          "status": [
            "draft",
            "active",
            "paused",
            "done",
            "dropped"
          ]
        },
        "labels": {
          "status": {
            "draft": "Draft",
            "active": "Started",
            "paused": "Paused",
            "done": "Finished",
            "dropped": "Dropped"
          }
        },
        "optional_when": {
          "goal": {
            "status": [
              "draft"
            ]
          }
        },
        "links": {
          "goal": {
            "to": "goal",
            "many": false
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          }
        }
      },
      "scratchpad": {
        "label": "Scratchpad",
        "description": "Your raw writing for one day, or a quick scratch note. Never edited or marked by an AI.",
        "folder": "01 Daily Notes",
        "template": null,
        "icon": "notebook-pen",
        "color": "input",
        "owner": "you",
        "required": [
          "date"
        ],
        "fields": [
          "created",
          "date",
          "processed",
          "processed_into",
          "processed_summary",
          "session_ids",
          "source",
          "tags"
        ],
        "values": {},
        "links": {},
        "path": "YYYY/MM/YYYY-MM-DD.md"
      },
      "topic": {
        "label": "Topic",
        "description": "A subject you follow over time. Up to three are in focus for a quarter (`in_focus`, chosen in the quarterly review).",
        "folder": "03 My Life/Topics",
        "template": "topic.md",
        "icon": "hash",
        "color": "control",
        "owner": "you",
        "required": [],
        "fields": [
          "created",
          "in_focus",
          "related_topics",
          "tags"
        ],
        "quick": [
          "related_topics",
          "in_focus"
        ],
        "values": {},
        "links": {
          "related_topics": {
            "to": "topic",
            "many": true
          }
        }
      },
      "source": {
        "label": "Source",
        "description": "Something someone else made: a book, article, video, podcast, post or paper, with your highlights. Synced by the Web Clipper or Readwise, linked to what it serves. When you keep its file (a PDF in 10 Files/Documents), source_file links to it, and the highlights ICOR PDF Annotation makes in that PDF link back to this source.",
        "folder": "06 Sources",
        "template": "source.md",
        "icon": "library",
        "color": "control",
        "owner": "you",
        "required": [
          "source_type"
        ],
        "fields": [
          "author",
          "captured",
          "companies",
          "consumed",
          "created",
          "key_elements",
          "my_thought",
          "people",
          "projects",
          "published",
          "source_file",
          "source_type",
          "source_url",
          "tags",
          "topics"
        ],
        "quick": [
          "source_type",
          "author",
          "topics"
        ],
        "values": {
          "source_type": [
            "book",
            "article",
            "video",
            "podcast",
            "post",
            "paper",
            "other"
          ]
        },
        "links": {
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          },
          "people": {
            "to": "person",
            "many": true
          },
          "companies": {
            "to": "company",
            "many": true
          }
        }
      },
      "meeting": {
        "label": "Meeting",
        "description": "A meeting: who was there, what was said, decided and left open.",
        "folder": "04 Notes/Meetings",
        "template": "meeting.md",
        "icon": "calendar-clock",
        "color": "control",
        "owner": "you",
        "required": [],
        "fields": [
          "created",
          "tags",
          "date",
          "started",
          "ended",
          "platform",
          "people",
          "companies",
          "projects",
          "key_elements",
          "topics"
        ],
        "quick": [
          "people",
          "projects"
        ],
        "values": {},
        "links": {
          "people": {
            "to": "person",
            "many": true
          },
          "companies": {
            "to": "company",
            "many": true
          },
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          }
        },
        "ask": [
          "date",
          "platform"
        ]
      },
      "log": {
        "label": "AI log",
        "description": "What an AI did in this folder on one day: one entry per change, when, who, where and what. Written by the AI, never edited afterwards.",
        "folder": "09 AI/Log",
        "template": null,
        "icon": "scroll-text",
        "color": "refine",
        "owner": "ai",
        "required": [
          "date"
        ],
        "fields": [
          "created",
          "date"
        ],
        "values": {},
        "links": {},
        "path": "YYYY/MM/YYYY-MM-DD AI log.md"
      },
      "review": {
        "label": "Review",
        "description": "One review, written with the AI. Weekly (skill weekly-review, YYYY/YYYY-Www.md): what happened, what worked, what to refine, and the Weekly Goals for the coming week. Quarterly (skill quarterly-review, YYYY/YYYY-Qn.md, with `quarter` and the `week` it was held in): the goals, the three Topics in focus, and what was retired or promoted.",
        "folder": "09 AI/Reviews",
        "template": null,
        "icon": "refresh-cw",
        "color": "refine",
        "owner": "ai",
        "required": [
          "week"
        ],
        "fields": [
          "created",
          "quarter",
          "week"
        ],
        "values": {},
        "links": {},
        "path": "YYYY/YYYY-Www.md"
      },
      "bot": {
        "label": "Bot",
        "description": "One of your bots: who it is, its face, its voice and its model, with its role in plain words as the body. Its memory is the note beside it; its conversations link to it. Made by the lead bot or ICOR Agents.",
        "folder": "09 AI/Bots",
        "template": null,
        "icon": "bot",
        "color": "refine",
        "owner": "ai",
        "required": [
          "name"
        ],
        "fields": [
          "created",
          "name",
          "description",
          "face",
          "eyes",
          "color",
          "avatar",
          "section",
          "pinned",
          "order",
          "lead",
          "hidden",
          "model",
          "codex_model",
          "gemini_model",
          "tools",
          "skills",
          "voice",
          "voice_id",
          "voice_speed",
          "voice_language",
          "permission",
          "notify"
        ],
        "values": {
          "permission": [
            "ask",
            "edits",
            "plan",
            "full"
          ],
          "notify": [
            "always",
            "need",
            "never"
          ]
        },
        "links": {},
        "path": "<Name>/<Name>.md"
      },
      "conversation": {
        "label": "Conversation",
        "description": "One conversation with the AI: a bot's day (one note a day, linked to the bot) or a saved chat. The bot, the notes it was asked about and the notes it worked on are links. Written by ICOR Agents as the conversation goes.",
        "folder": "09 AI/Conversations",
        "template": null,
        "icon": "messages-square",
        "color": "refine",
        "owner": "ai",
        "required": [
          "date"
        ],
        "fields": [
          "created",
          "date",
          "bot",
          "provider",
          "source",
          "session_ids"
        ],
        "values": {},
        "links": {
          "bot": {
            "to": "bot",
            "many": false
          }
        },
        "path": "YYYY/MM/YYYY-MM-DD <name>.md"
      },
      "bot-journal": {
        "label": "Bot journal",
        "description": "One bot's journal for one day: the insights it wrote down from its own area of work after a conversation went quiet, each linked to the conversation it came from. Written by ICOR Agents; the person's own journal is never written by a bot.",
        "folder": "09 AI/Bots",
        "template": null,
        "icon": "notebook-pen",
        "color": "refine",
        "owner": "ai",
        "required": [
          "date",
          "bot"
        ],
        "fields": [
          "created",
          "date",
          "bot"
        ],
        "values": {},
        "links": {
          "bot": {
            "to": "bot",
            "many": false
          }
        },
        "path": "<Name>/Journal/YYYY-MM-DD <Name> journal.md"
      },
      "ai-routine": {
        "label": "AI routine",
        "description": "A job your AI does again and again, scheduled in ICOR Agents: which bot does it, when, and whether it is on. The steps are the body of the note, in plain words. A routine note without these properties only describes the job and never runs on its own. Not the Planner's routine (planner-routine), which is a block of steps for your day.",
        "folder": "09 AI/Routines",
        "template": null,
        "icon": "calendar-clock",
        "color": "refine",
        "owner": "ai",
        "required": [
          "bot",
          "schedule",
          "enabled"
        ],
        "fields": [
          "created",
          "bot",
          "schedule",
          "enabled",
          "permission"
        ],
        "values": {
          "enabled": [
            "true",
            "false"
          ],
          "permission": [
            "ask",
            "accept-edits"
          ]
        },
        "links": {
          "bot": {
            "to": "bot",
            "many": false
          }
        }
      }
    }
  };

  // kit/settings.ts
  var OB = null;
  function useObsidian(o) {
    OB = o;
  }
  var kitObsidian = () => OB;
  var ob = () => {
    if (!OB) throw new Error("ICOR kit: call useObsidian({ Setting, … }) before drawing a settings page");
    return OB;
  };
  var docOf = (el) => el.doc ?? el.ownerDocument;
  var winOf = (el) => el.win ?? docOf(el).defaultView;
  function newEl(near, tag) {
    const doc = typeof near.createElement === "function" ? near : docOf(near);
    const win = doc.win ?? doc.defaultView;
    return typeof win?.createEl === "function" ? win.createEl(tag) : doc.createElement(tag);
  }
  var QUIET_DEBUG = false;
  function kitDebug(on) {
    QUIET_DEBUG = on;
  }
  function kitQuiet(e) {
    if (QUIET_DEBUG) console.debug("ICOR kit: passed over", e);
  }
  var seq = 0;
  var uid = (what) => `ik-set-${what}-${++seq}`;
  function mk(parent, tag, cls, text) {
    const e = newEl(parent, tag);
    if (cls) e.className = cls;
    if (text !== void 0) e.textContent = text;
    parent.appendChild(e);
    return e;
  }
  var icon = (el, id) => {
    OB?.setIcon?.(el, id);
    return el;
  };
  var drawIcon = icon;
  var btn = (parent, label, kind = "") => {
    const b = mk(parent, "button", ["ik-btn", ...kind.split(" ").filter(Boolean).map((k) => `ik-btn--${k}`)].join(" "), label);
    b.type = "button";
    return b;
  };
  var isSetting = (h) => !!h.controlEl && !!h.settingEl;
  var mountOf = (host) => isSetting(host) ? host.controlEl : host;
  var hide = (el, hidden) => {
    el.hidden = hidden;
  };
  function settingsPage(containerEl, pluginId) {
    containerEl.classList.add("ik-set-tab");
    containerEl.setAttribute("data-ink-plugin", pluginId);
    const page = mk(containerEl, "div", "ik-set");
    page.setAttribute("data-ink-plugin", pluginId);
    return page;
  }
  var HEADER_HOOKS = [];
  function registerHeaderHook(hook) {
    if (!HEADER_HOOKS.includes(hook)) HEADER_HOOKS.push(hook);
  }
  function header(page, o) {
    const head = mk(page, "div", "ik-set-head");
    if (o.icon) {
      const i = icon(mk(head, "div", "ik-set-head__icon"), o.icon);
      i.setAttribute("aria-hidden", "true");
      if (o.place) i.style.setProperty("--place", o.place);
    }
    const main = mk(head, "div", "ik-set-head__main");
    const title = mk(main, "div", "ik-set-head__title", o.title);
    title.setAttribute("role", "heading");
    title.setAttribute("aria-level", "2");
    mk(main, "div", "ik-set-head__lede", o.lede);
    const meta = mk(main, "div", "ik-set-head__meta");
    if (o.version) mk(meta, "span", "ik-set-head__version", o.version);
    for (const l of o.links ?? []) link(meta, { text: l.label, href: l.href });
    if (o.deps?.length) {
      const deps = mk(main, "div", "ik-set-head__deps");
      for (const d of o.deps) {
        const chip = mk(deps, "span", `ik-chip ik-set-dep ${d.on ? "is-on" : "is-off"}`);
        mk(chip, "span", "ik-dot");
        mk(chip, "span", "", `${d.name} · ${d.on ? "on" : "off"}`);
        if (!d.on && d.turnOn) {
          const turn = btn(deps, "Turn on", "ghost sm");
          turn.addEventListener("click", () => {
            void d.turnOn?.();
          });
        }
      }
    }
    const id = page.getAttribute("data-ink-plugin") ?? "";
    for (const hook of HEADER_HOOKS) {
      try {
        hook(page, id);
      } catch (e) {
        console.error(e);
      }
    }
    return head;
  }
  function banner(page, o) {
    const b = mk(page, "div", "ik-set-banner");
    b.setAttribute("role", "status");
    icon(mk(b, "span", "ik-set-banner__icon"), o.icon ?? "alert-triangle").setAttribute("aria-hidden", "true");
    mk(b, "span", "ik-set-banner__text", o.text);
    if (o.action) {
      const a = o.action;
      btn(b, a.label, "sm").addEventListener("click", () => {
        void a.run();
      });
    }
    return b;
  }
  function group(page, o) {
    const el = mk(page, "section", "ik-set-group");
    if (o.id) el.id = o.id;
    const head = mk(el, "div", "ik-set-group__head");
    const title = mk(head, "span", "ik-set-group__title", o.name);
    title.setAttribute("role", "heading");
    title.setAttribute("aria-level", "3");
    if (o.lede) mk(el, "div", "ik-set-group__lede", o.lede);
    const body = mk(el, "div", "ik-set-group__body");
    if (o.info) info(head, { label: o.name, ...typeof o.info === "string" ? { text: o.info } : o.info }, el);
    return { el, head, body };
  }
  function setRow(container, o) {
    const s = new (ob()).Setting(container);
    s.setName(o.name);
    if (o.sub) s.setDesc(o.sub);
    s.settingEl.classList.add("ik-set-row");
    if (!o.sub) s.settingEl.classList.add("ik-set-row--bare");
    if (o.stack) s.settingEl.classList.add("ik-set-row--stack");
    if (o.cls) for (const c of o.cls.split(/\s+/).filter(Boolean)) s.settingEl.classList.add(c);
    if (o.id) s.settingEl.id = o.id;
    s.nameEl.classList.add("ik-set-row__label");
    s.descEl.classList.add("ik-set-row__sub");
    s.controlEl.classList.add("ik-set-row__control");
    if (o.info) {
      const io = typeof o.info === "string" ? { text: o.info } : { ...o.info };
      if (o.link && !io.link) io.link = o.link;
      info(s.nameEl, { label: o.name, ...io }, s.settingEl, s.infoEl);
    }
    return s;
  }
  function toggleRow(container, o) {
    const s = setRow(container, o);
    s.addToggle((t) => {
      t.setValue(o.value);
      t.onChange(o.onChange);
      t.toggleEl.classList.add("ik-toggle");
      t.toggleEl.setAttribute("aria-label", o.name);
      s.nameEl.classList.add("is-toggle-label");
      s.nameEl.addEventListener("click", (ev) => {
        if (!ev.target.closest?.(".ik-set-info, .ik-tip")) t.toggleEl.click();
      });
    });
    return s;
  }
  function tipPlace(o) {
    const gap = o.gap ?? 6;
    const above = o.btn.top - o.tip.height - gap >= o.boundTop;
    const top = above ? o.btn.top - o.host.top - o.tip.height - gap : o.btn.bottom - o.host.top + gap;
    const centre = o.btn.left + o.btn.width / 2 - o.host.left - o.tip.width / 2;
    const left = Math.max(0, Math.min(centre, Math.max(0, o.host.width - o.tip.width)));
    return { side: above ? "above" : "below", top: Math.round(top), left: Math.round(left) };
  }
  var fillTip = (box, o) => {
    const m = /^(.+?[.!?])(\s+[\s\S]*)?$/.exec(o.text.trim());
    mk(box, "span", "ik-tip__lead", m ? m[1] : o.text);
    if (m?.[2]) mk(box, "span", "ik-tip__rest", m[2]);
    if (o.link) {
      const l = link(box, { text: o.linkText ?? "How it works", href: o.link });
      l.classList.add("ik-tip__link");
    }
  };
  function info(after, o, host = after, moreIn) {
    const win = winOf(after);
    const button = mk(after, "button", "ik-set-info");
    button.type = "button";
    icon(button, "info");
    button.setAttribute("aria-label", `About ${o.label.toLowerCase().startsWith("about ") ? o.label.slice(6) : o.label}`);
    const tipId = uid("tip");
    button.setAttribute("aria-describedby", tipId);
    host.classList.add("ik-set-tiphost");
    const tip2 = mk(host, "div", "ik-tip");
    tip2.id = tipId;
    tip2.setAttribute("role", "tooltip");
    fillTip(tip2, o);
    hide(tip2, true);
    let more = null;
    if (moreIn) {
      more = mk(moreIn, "div", "ik-set-row__more");
      more.id = uid("more");
      fillTip(more, o);
      hide(more, true);
      button.setAttribute("aria-controls", more.id);
      button.setAttribute("aria-expanded", "false");
    }
    let openT = null, closeT = null, touch = false;
    const clear = () => {
      if (openT !== null) {
        win.clearTimeout(openT);
        openT = null;
      }
      if (closeT !== null) {
        win.clearTimeout(closeT);
        closeT = null;
      }
    };
    const place = () => {
      const b = button.getBoundingClientRect?.(), h = host.getBoundingClientRect?.(), t = tip2.getBoundingClientRect?.();
      if (!b || !h || !t) return;
      const pane = host.closest?.(".vertical-tab-content, .ik-set");
      const p = tipPlace({ btn: b, host: h, tip: { width: t.width, height: t.height }, boundTop: pane?.getBoundingClientRect?.().top ?? 0 });
      tip2.style.setProperty("--ik-tip-x", `${p.left}px`);
      tip2.style.setProperty("--ik-tip-y", `${p.top}px`);
      tip2.classList.toggle("is-below", p.side === "below");
    };
    const api = {
      button,
      tip: tip2,
      more,
      open() {
        clear();
        if (!tip2.hidden) return;
        hide(tip2, false);
        place();
        tip2.classList.add("is-open");
      },
      close() {
        clear();
        tip2.classList.remove("is-open");
        hide(tip2, true);
      },
      isOpen: () => !tip2.hidden
    };
    const later = (fn, ms) => win.setTimeout(fn, ms);
    const leave = () => {
      if (openT !== null) {
        win.clearTimeout(openT);
        openT = null;
      }
      if (closeT === null && !tip2.hidden) closeT = later(() => api.close(), 120);
    };
    const stay = () => {
      if (closeT !== null) {
        win.clearTimeout(closeT);
        closeT = null;
      }
    };
    button.addEventListener("pointerdown", (ev) => {
      touch = ev.pointerType === "touch" || ev.pointerType === "pen";
    });
    button.addEventListener("pointerenter", (ev) => {
      if (ev.pointerType && ev.pointerType !== "mouse") return;
      stay();
      if (tip2.hidden && openT === null) openT = later(() => {
        openT = null;
        api.open();
      }, 300);
    });
    button.addEventListener("pointerleave", leave);
    tip2.addEventListener("pointerenter", stay);
    tip2.addEventListener("pointerleave", leave);
    button.addEventListener("focus", () => {
      if (!touch && !OB?.Platform?.isMobile) api.open();
    });
    button.addEventListener("blur", (ev) => {
      const to = ev.relatedTarget;
      if (!to || !tip2.contains(to)) api.close();
    });
    tip2.addEventListener("focusout", (ev) => {
      const to = ev.relatedTarget;
      if (to !== button && (!to || !tip2.contains(to))) api.close();
    });
    const esc = (ev) => {
      const k = ev;
      if (k.key !== "Escape") return;
      const wasOpen = !tip2.hidden || (more ? !more.hidden : false);
      api.close();
      if (more && !more.hidden) {
        hide(more, true);
        button.setAttribute("aria-expanded", "false");
      }
      if (wasOpen) {
        k.preventDefault();
        k.stopPropagation();
      }
    };
    button.addEventListener("keydown", esc);
    tip2.addEventListener("keydown", esc);
    button.addEventListener("click", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      if ((touch || OB?.Platform?.isMobile) && more) {
        const open = more.hidden;
        hide(more, !open);
        button.setAttribute("aria-expanded", String(open));
        api.close();
      } else if (tip2.hidden) api.open();
      touch = false;
    });
    return api;
  }
  var tip = (after, o) => info(after, o, after);
  var outside = (href) => /^(https?:|mailto:)/i.test(href);
  function link(host, o) {
    const a = mk(host, "a", "ik-set-link", o.text);
    a.href = o.href;
    if (outside(o.href)) {
      a.target = "_blank";
      a.rel = "noopener";
      mk(a, "span", "ik-set-link__out", "↗").setAttribute("aria-hidden", "true");
    }
    return a;
  }
  var sapp = (app) => app;
  function openObsidianTab(app, tabId, filter) {
    const s = sapp(app).setting;
    s?.open?.();
    s?.openTabById?.(tabId);
    if (filter) {
      const t = s?.activeTab;
      t?.searchComponent?.setValue?.(filter);
      t?.updateHotkeyVisibility?.();
    }
  }
  function obsidianTabButton(host, o) {
    const b = btn(mountOf(host), o.label, "ghost sm");
    b.addEventListener("click", () => openObsidianTab(o.app, o.tab, o.filter));
    return b;
  }
  var FIELDS = "input:not([type=hidden]):not([disabled]), select:not([disabled]), textarea:not([disabled])";
  var FOCUSABLE = `${FIELDS}, button:not([disabled]), [tabindex]:not([tabindex="-1"])`;
  var shown = (el) => {
    for (let x = el; x; x = x.parentElement) if (x.hidden) return false;
    return true;
  };
  function firstField(el) {
    for (const sel of [FIELDS, FOCUSABLE]) {
      if (el.matches?.(sel) && shown(el)) return el;
      const f = Array.from(el.querySelectorAll?.(sel) ?? []).find(shown);
      if (f) return f;
    }
    return null;
  }
  function findIn(root, id) {
    if (root.id === id) return root;
    for (const c of Array.from(root.children)) {
      const f = findIn(c, id);
      if (f) return f;
    }
    return null;
  }
  function openSettings(app, pluginId, anchor) {
    const s = sapp(app).setting;
    s?.open?.();
    s?.openTabById?.(pluginId);
    if (!anchor) return Promise.resolve(!!s?.openTabById);
    const root = s?.activeTab?.containerEl;
    if (!root) return Promise.resolve(false);
    const win = winOf(root);
    const go = () => {
      const el = findIn(root, anchor);
      if (!el) return false;
      const det = el.closest?.("details") ?? null;
      if (det && !det.open) det.open = true;
      el.scrollIntoView?.({ block: "start", behavior: "smooth" });
      firstField(el)?.focus?.();
      return true;
    };
    return new Promise((done) => win.setTimeout(() => go() ? done(true) : win.setTimeout(() => done(go()), 120), 0));
  }
  function confirmInPlace(button, o) {
    button.addEventListener("click", () => {
      const parent = button.parentElement;
      if (!parent) return;
      const box = newEl(button, "span");
      box.className = "ik-set-confirm";
      box.setAttribute("role", "group");
      parent.insertBefore(box, button);
      hide(button, true);
      mk(box, "span", "ik-set-confirm__ask", o.ask);
      const yes = btn(box, o.confirm, "sm");
      yes.classList.add("ik-set-confirm__yes");
      const no = btn(box, "Cancel", "ghost sm");
      const back = () => {
        box.remove();
        hide(button, false);
        button.focus?.();
      };
      yes.addEventListener("click", () => {
        back();
        void o.run();
      });
      no.addEventListener("click", back);
      box.addEventListener("keydown", (ev) => {
        if (ev.key === "Escape") {
          ev.preventDefault();
          ev.stopPropagation();
          back();
        }
      });
      no.focus?.();
    });
  }
  function empty(host, o) {
    const e = mk(host, "div", "ik-empty ik-empty--compact");
    mk(e, "div", "ik-empty__title", o.title);
    if (o.text) mk(e, "div", "ik-empty__text", o.text);
    if (o.action) {
      const a = o.action;
      btn(e, a.label, "sm").addEventListener("click", () => {
        void a.run();
      });
    }
    return e;
  }
  var CONNECT_STATES = ["off", "checking", "on", "error", "partial"];
  function secretField(host, o) {
    const el = mk(mountOf(host), "div", "ik-set-secret");
    let input = null;
    const api = {
      el,
      get input() {
        return input;
      },
      setSaved(saved) {
        draw(saved);
      },
      submit() {
        const v = input?.value.trim() ?? "";
        if (!v) return;
        if (input) input.value = "";
        o.onInput?.(false);
        void o.onSave(v);
      },
      value: () => input?.value.trim() ?? ""
    };
    const draw = (saved) => {
      el.textContent = "";
      input = null;
      el.classList.toggle("is-saved", saved);
      if (saved) {
        const s = mk(el, "span", "ik-set-secret__saved");
        mk(s, "span", "ik-set-secret__dots", "••••").setAttribute("aria-hidden", "true");
        mk(s, "span", "", o.savedText ?? "saved on this device");
        btn(el, "Replace", "ghost sm").addEventListener("click", () => {
          draw(false);
          input?.focus?.();
        });
        return;
      }
      const field = mk(el, "div", "ik-field ik-set-secret__field");
      input = mk(field, "input");
      input.type = "password";
      input.autocomplete = "off";
      input.spellcheck = false;
      input.setAttribute("aria-label", o.label);
      if (o.placeholder) input.placeholder = o.placeholder;
      const inp = input;
      inp.addEventListener("input", () => o.onInput?.(!!inp.value.trim()));
      inp.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" && o.submit !== null) {
          ev.preventDefault();
          api.submit();
        }
      });
      const paste = btn(field, "Paste", "ghost sm");
      paste.addEventListener("click", () => {
        const clip = winOf(el).navigator?.clipboard;
        void clip?.readText?.().then((t) => {
          inp.value = t.trim();
          o.onInput?.(!!inp.value);
          inp.focus?.();
        }, () => inp.focus?.());
      });
      if (o.submit !== null) btn(el, o.submit ?? "Save", "sm").addEventListener("click", () => api.submit());
    };
    draw(o.saved);
    return api;
  }
  var statusClass = (s) => `is-${s}`;
  function connectBlock(page, o) {
    const el = mk(page, "section", "ik-set-group ik-set-connect");
    el.id = `connect-${o.service}`;
    const card = mk(el, "div", "ik-set-group__body");
    const head = mk(card, "div", "ik-set-connect__head");
    icon(mk(head, "span", "ik-set-connect__logo"), o.logo ?? "plug").setAttribute("aria-hidden", "true");
    const who = mk(head, "div", "ik-set-connect__who");
    const name = mk(who, "div", "ik-set-connect__name", o.name);
    name.setAttribute("role", "heading");
    name.setAttribute("aria-level", "3");
    const status = mk(who, "div", "ik-set-status ik-set-connect__sub");
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    mk(status, "span", "ik-dot");
    const statusText = mk(status, "span", "ik-set-status__text");
    const button = btn(head, "", "");
    button.classList.add("ik-set-connect__btn");
    const label = mk(button, "span", "ik-set-connect__label");
    mk(button, "span", "ik-key ik-set-connect__key", "↵").setAttribute("aria-hidden", "true");
    let steps = null, secret = null, pasted = false;
    if (o.token) {
      const t = o.token;
      steps = mk(card, "ol", "ik-set-steps");
      t.steps.forEach((st) => {
        const li = mk(steps, "li", "ik-set-steps__step");
        const s = typeof st === "string" ? { text: st } : st;
        if (s.href) link(li, { text: s.text, href: s.href });
        else li.textContent = s.text;
      });
      const last = steps.lastElementChild ?? steps;
      secret = secretField(last, { saved: false, label: t.label, placeholder: t.placeholder, submit: null, onSave: (v) => t.connect(v), onInput: (has) => {
        pasted = has;
        draw();
      } });
      secret.input?.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          if (pasted) button.click();
        }
      });
    }
    const body = mk(card, "div", "ik-set-connect__body");
    let foot = null;
    if (o.foot) {
      foot = mk(card, "div", "ik-set-connect__foot");
      if (o.foot.disconnect) {
        const d = o.foot.disconnect;
        const off = btn(foot, "Disconnect", "ghost sm");
        off.classList.add("ik-set-connect__off");
        confirmInPlace(off, { ask: d.ask, confirm: "Disconnect", run: d.run });
      }
      if (o.foot.manage) link(foot, { text: o.foot.manage.label, href: o.foot.manage.href }).classList.add("ik-set-connect__manage");
    }
    let view = { state: o.state, status: o.status, action: o.action ?? null };
    const draw = () => {
      for (const s of CONNECT_STATES) el.classList.remove(statusClass(s));
      el.classList.add(statusClass(view.state));
      el.setAttribute("data-state", view.state);
      statusText.textContent = view.status;
      const off = view.state === "off";
      const tokenWaits = off && !!o.token;
      const action = tokenWaits ? pasted ? { label: "Connect", run: () => secret?.submit() } : null : view.action ?? null;
      label.textContent = action?.label ?? "";
      hide(button, !action);
      button.disabled = view.state === "checking";
      if (steps) hide(steps, !off);
      hide(body, !(view.state === "on" || view.state === "partial"));
      if (foot) hide(foot, off || view.state === "checking");
    };
    button.addEventListener("click", () => {
      if (button.disabled) return;
      if (view.state === "off" && o.token) {
        if (pasted) secret?.submit();
        return;
      }
      void view.action?.run();
    });
    draw();
    return { el, body, button, secret, view: () => ({ ...view }), setState(v) {
      view = { ...v, action: v.action ?? null };
      draw();
    } };
  }
  function keyTable(host, o) {
    const el = mk(host, "div", "ik-set-keys");
    const mac = isMac();
    const row = (into, r) => {
      const line = mk(into, "div", "ik-set-keys__row");
      mk(line, "span", "ik-set-keys__name", r.name);
      mk(line, "span", "ik-key", chordCaps(r.keys, mac));
    };
    const fold = o.fold ?? 8;
    o.rows.slice(0, fold).forEach((r) => row(el, r));
    if (o.rows.length > fold) {
      const more = mk(el, "details", "ik-set-keys__more");
      mk(more, "summary", "ik-set-keys__all", `All keys (${o.rows.length})`);
      o.rows.slice(fold).forEach((r) => row(more, r));
    }
    return el;
  }
  var HINTS_MAX = 3;
  function hintsOf(hints, mac) {
    return hints.map((h) => Array.isArray(h) ? { keys: h[0], label: h[1] } : h).filter((h) => h && h.keys && h.label).slice(0, HINTS_MAX).map((h) => ({ keys: /[A-Za-z]\+./.test(h.keys) ? chordCaps(h.keys, mac) : h.keys, label: h.label }));
  }
  function keyHints(host, o) {
    const el = mk(host, "div", `ik-hints${o.bar ? " ik-hints--bar" : ""}${o.cls ? ` ${o.cls}` : ""}`);
    setHints(el, o.hints);
    return el;
  }
  function setHints(el, hints) {
    el.textContent = "";
    for (const h of hintsOf(hints, isMac())) {
      const hint = mk(el, "span", "ik-hint");
      mk(hint, "kbd", "ik-key ik-key--quiet", h.keys);
      mk(hint, "span", "ik-hint__label", h.label);
    }
  }
  var advancedKey = (pluginId) => `icor-kit:settings-advanced:${pluginId}`;
  function advanced(page, o) {
    const el = mk(page, "details", "ik-set-advanced");
    const sum = mk(el, "summary", "ik-set-advanced__summary");
    const words = mk(sum, "span", "ik-set-advanced__words");
    mk(words, "span", "ik-set-advanced__title", o.title ?? "Advanced");
    mk(words, "span", "ik-set-advanced__sub", o.sub ?? "Folders, keys, programs and logs");
    icon(mk(sum, "span", "ik-set-advanced__chev"), "chevron-right").setAttribute("aria-hidden", "true");
    const body = mk(el, "div", "ik-set-advanced__body");
    const store = (() => {
      try {
        return winOf(page).localStorage ?? null;
      } catch {
        return null;
      }
    })();
    const key = advancedKey(o.pluginId);
    try {
      el.open = o.open ?? store?.getItem(key) === "open";
    } catch {
      el.open = !!o.open;
    }
    el.addEventListener("toggle", () => {
      try {
        store?.setItem(key, el.open ? "open" : "closed");
      } catch (e) {
        kitQuiet(e);
      }
    });
    return { el, body };
  }
  function select(host, o) {
    const wrap = mk(mountOf(host), "div", "ik-field ik-select");
    const sel = mk(wrap, "select");
    for (const [v, l] of o.options) {
      const op = mk(sel, "option", "", l);
      op.value = v;
    }
    sel.value = o.value;
    if (o.label) sel.setAttribute("aria-label", o.label);
    icon(mk(wrap, "span", "ik-select__chev"), "chevron-down").setAttribute("aria-hidden", "true");
    sel.addEventListener("change", () => {
      void o.onChange(sel.value);
    });
    return sel;
  }
  function segFits(labels, column = 240) {
    if (labels.length > 3) return false;
    const width = 6 + labels.reduce((w, l) => w + 24 + l.length * 6.6, 0) + (labels.length - 1) * 2;
    return width <= column;
  }
  var rangeText = (min, max, unit) => `Between ${min} and ${max}${unit ? ` ${unit}` : ""}`;
  function numberIn(text, min = -Infinity, max = Infinity) {
    const t = text.trim().replace(",", ".");
    if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
    const n = Number(t);
    return n >= min && n <= max ? n : null;
  }
  function numberField(host, o) {
    const wrap = mk(mountOf(host), "div", "ik-field ik-set-number");
    const input = mk(wrap, "input");
    input.type = "text";
    input.inputMode = "decimal";
    input.value = String(o.value);
    if (o.label) input.setAttribute("aria-label", o.label);
    if (o.unit) mk(wrap, "span", "ik-field__unit", o.unit);
    const desc = isSetting(host) ? host.descEl : null;
    const said = desc?.textContent ?? "";
    input.addEventListener("input", () => {
      const n = numberIn(input.value, o.min, o.max);
      wrap.classList.toggle("is-bad", n === null);
      input.setAttribute("aria-invalid", String(n === null));
      if (desc) {
        desc.textContent = n === null && o.min !== void 0 && o.max !== void 0 ? rangeText(o.min, o.max, o.unit) : said;
        desc.classList.toggle("is-bad", n === null);
      }
      if (n !== null) void o.onChange(n);
    });
    return input;
  }
  function parseTime(text) {
    const m = /^(\d{1,2})(?:[:.]?(\d{2}))?(am|pm|a\.m\.|p\.m\.)?$/.exec(text.trim().toLowerCase().replace(/\s+/g, ""));
    if (!m?.[1]) return null;
    let h = Number(m[1]);
    const min = Number(m[2] ?? 0);
    const ap = m[3]?.charAt(0);
    if (min > 59) return null;
    if (ap) {
      if (h < 1 || h > 12) return null;
      h = h % 12 + (ap === "p" ? 12 : 0);
    }
    if (h > 23) return null;
    return `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
  }
  function timeRange(host, o) {
    const wrap = mk(mountOf(host), "div", "ik-set-time");
    let from = o.from, to = o.to;
    const field = (value, which, set) => {
      const f = mk(wrap, "div", "ik-field ik-set-time__field");
      const i = mk(f, "input");
      i.type = "text";
      i.value = value;
      i.setAttribute("aria-label", `${o.label ?? "Time"}, ${which}`);
      i.addEventListener("change", () => {
        const v = parseTime(i.value);
        f.classList.toggle("is-bad", v === null);
        if (v === null) return;
        i.value = v;
        set(v);
        void o.onChange(from, to);
      });
      return i;
    };
    field(from, "from", (v) => {
      from = v;
    });
    mk(wrap, "span", "ik-set-time__dash", "–").setAttribute("aria-hidden", "true");
    field(to, "to", (v) => {
      to = v;
    });
    return wrap;
  }
  function vaultFolders(app) {
    const v = sapp(app).vault;
    const all = v?.getAllFolders?.(false)?.map((f) => f.path) ?? (v?.getAllLoadedFiles?.() ?? []).filter((f) => Array.isArray(f.children)).map((f) => f.path);
    return all.filter((p) => p && p !== "/").sort((a, b) => a.localeCompare(b));
  }
  function pickFolder(app, chosen, placeholder = "Pick a folder") {
    const Modal = OB?.FuzzySuggestModal;
    if (!Modal) return;
    const folders = vaultFolders(app);
    const m = new Modal(app);
    m.getItems = () => folders;
    m.getItemText = (f) => f;
    m.onChooseItem = (f) => {
      void chosen(f);
    };
    m.setPlaceholder(placeholder);
    m.open();
  }
  var lastPart = (p) => p.split("/").filter(Boolean).pop() ?? p;
  function folderPicker(host, o) {
    const wrap = mk(mountOf(host), "div", "ik-set-folder-wrap");
    const b = mk(wrap, "button", "ik-set-folder");
    b.type = "button";
    icon(mk(b, "span", "ik-set-folder__icon"), "folder").setAttribute("aria-hidden", "true");
    const name = mk(b, "span", "ik-set-folder__name");
    const reset = btn(wrap, "↺ Default", "ghost sm");
    reset.classList.add("ik-set-folder__reset");
    let value = o.value;
    const draw = () => {
      name.textContent = value ? lastPart(value) : o.emptyText ?? "Pick a folder";
      b.classList.toggle("is-empty", !value);
      b.setAttribute("aria-label", value ? `Folder: ${value}. Change` : o.emptyText ?? "Pick a folder");
      if (OB?.setTooltip) OB.setTooltip(b, value || (o.emptyText ?? ""));
      else b.title = value;
      hide(reset, o.defaultValue === void 0 || value === o.defaultValue);
    };
    const set = (p) => {
      value = p;
      draw();
      void o.onChange(p);
    };
    b.addEventListener("click", () => pickFolder(o.app, set));
    reset.addEventListener("click", () => set(o.defaultValue ?? ""));
    draw();
    return wrap;
  }
  function folderChips(host, o) {
    const wrap = mk(mountOf(host), "div", "ik-set-chips");
    let values = [...o.values];
    const draw = () => {
      wrap.textContent = "";
      for (const p of values) {
        const c = mk(wrap, "span", "ik-chip ik-set-chip");
        mk(c, "span", "", lastPart(p));
        if (OB?.setTooltip) OB.setTooltip(c, p);
        else c.title = p;
        const x = mk(c, "button", "ik-set-chip__x");
        x.type = "button";
        x.setAttribute("aria-label", `Remove ${p}`);
        icon(x, "x");
        x.addEventListener("click", () => {
          values = values.filter((v) => v !== p);
          draw();
          void o.onChange(values);
        });
      }
      btn(wrap, "Add folder", "ghost sm").addEventListener("click", () => pickFolder(o.app, (p) => {
        if (!values.includes(p)) {
          values = [...values, p];
          draw();
          void o.onChange(values);
        }
      }));
    };
    draw();
    return wrap;
  }
  var MOD_KEYS = /* @__PURE__ */ new Set(["Shift", "Control", "Alt", "Meta", "OS", "AltGraph", "CapsLock"]);
  var KEY_NAMES = { " ": "Space", ArrowUp: "Up", ArrowDown: "Down", ArrowLeft: "Left", ArrowRight: "Right", Enter: "Enter", Tab: "Tab", Backspace: "Backspace", Delete: "Delete", Escape: "Escape" };
  function chordOf(e, mac) {
    if (MOD_KEYS.has(e.key)) return null;
    const code = e.code ?? "";
    let key = /^Key([A-Z])$/.exec(code)?.[1] ?? /^Digit(\d)$/.exec(code)?.[1] ?? KEY_NAMES[e.key] ?? (e.key.length === 1 ? e.key.toUpperCase() : e.key);
    if (!key) return null;
    if (key === "Dead") key = code || key;
    const mods = [];
    if (mac ? e.metaKey : e.ctrlKey) mods.push("Mod");
    if (mac && e.ctrlKey) mods.push("Ctrl");
    if (!mac && e.metaKey) mods.push("Meta");
    if (e.altKey) mods.push("Alt");
    if (e.shiftKey) mods.push("Shift");
    return [...mods, key].join("+");
  }
  var MAC_SIGNS = { Ctrl: "⌃", Alt: "⌥", Shift: "⇧", Mod: "⌘", Meta: "⌘", Up: "↑", Down: "↓", Left: "←", Right: "→", Enter: "↵", Backspace: "⌫", Delete: "⌦", Escape: "esc", Tab: "⇥", Space: "Space" };
  var MAC_ORDER = ["Ctrl", "Alt", "Shift", "Mod", "Meta"];
  function chordCaps(chord, mac) {
    const parts = chord.split("+").filter(Boolean);
    const key = parts.pop() ?? "";
    if (mac) {
      const mods = [...parts].sort((a, b) => MAC_ORDER.indexOf(a) - MAC_ORDER.indexOf(b));
      return mods.map((m) => MAC_SIGNS[m] ?? m).join("") + (MAC_SIGNS[key] ?? key);
    }
    const names = { Mod: "Ctrl", Meta: "Win" };
    const order = ["Mod", "Ctrl", "Meta", "Alt", "Shift"];
    return [...parts].sort((a, b) => order.indexOf(a) - order.indexOf(b)).map((m) => names[m] ?? m).concat(key).join("+");
  }
  var isMac = () => OB?.Platform?.isMacOS ?? false;
  function hotkeyField(host, o) {
    const root = mk(mountOf(host), "div", "ik-set-hotkey-wrap");
    const field = mk(root, "div", "ik-field ik-set-hotkey");
    const rec = mk(field, "button", "ik-set-hotkey__keys");
    rec.type = "button";
    const clear = mk(field, "button", "ik-set-hotkey__clear");
    clear.type = "button";
    clear.setAttribute("aria-label", "Clear shortcut");
    icon(clear, "x");
    const msg = mk(root, "div", "ik-set-hotkey__msg");
    msg.setAttribute("role", "status");
    let value = o.value, recording = false;
    const mac = isMac();
    const draw = () => {
      rec.textContent = "";
      field.classList.toggle("is-recording", recording);
      if (recording) rec.textContent = "Press keys…";
      else if (value) mk(rec, "span", "ik-key", chordCaps(value, mac));
      else mk(rec, "span", "ik-set-hotkey__placeholder", o.placeholder ?? "Record shortcut");
      rec.setAttribute("aria-label", `${o.label ?? "Shortcut"}: ${recording ? "press keys" : value ? chordCaps(value, mac) : "none"}`);
      hide(clear, !value || recording);
      msg.textContent = "";
      const who = value && !recording ? o.conflict?.(value) : null;
      field.classList.toggle("is-bad", !!who);
      root.classList.toggle("is-bad", !!who);
      if (who) msg.textContent = `${chordCaps(value, mac)} is taken by ${who}. Pick another.`;
      else if (!value && !recording && o.suggest) {
        const s = o.suggest;
        const use = btn(msg, `Use ${chordCaps(s, mac)}`, "ghost sm");
        use.classList.add("ik-set-hotkey__suggest");
        use.addEventListener("click", () => api.set(s));
      }
    };
    const api = { el: root, value: () => value, set(c) {
      value = c;
      recording = false;
      draw();
      void o.onChange(c);
    } };
    rec.addEventListener("click", () => {
      recording = !recording;
      draw();
    });
    rec.addEventListener("blur", () => {
      if (recording) {
        recording = false;
        draw();
      }
    });
    rec.addEventListener("keydown", (k) => {
      if (!recording) return;
      k.preventDefault();
      k.stopPropagation();
      if (k.key === "Escape") {
        recording = false;
        draw();
        return;
      }
      const c = chordOf(k, mac);
      if (c) api.set(c);
    });
    clear.addEventListener("click", () => api.set(null));
    draw();
    return api;
  }
  var DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function dayPicker(host, o) {
    const wrap = mk(mountOf(host), "div", "ik-set-days");
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", "Days");
    const on = new Set(o.value);
    const order = o.mondayFirst === false ? [0, 1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5, 6, 0];
    for (const d of order) {
      const b = mk(wrap, "button", "ik-set-day", (DAY_NAMES[d] ?? "?").charAt(0));
      b.type = "button";
      b.setAttribute("aria-label", DAY_NAMES[d] ?? "");
      b.setAttribute("aria-pressed", String(on.has(d)));
      b.addEventListener("click", () => {
        if (on.has(d)) on.delete(d);
        else on.add(d);
        b.setAttribute("aria-pressed", String(on.has(d)));
        void o.onChange(order.filter((x) => on.has(x)));
      });
    }
    return wrap;
  }
  function list(host, o) {
    const el = mk(host, "div", "ik-set-list");
    const max = o.max ?? 8;
    if (!o.items.length && o.empty) {
      empty(el, o.empty);
      return el;
    }
    const rows = mk(el, "div", "ik-set-list__rows");
    const items = o.items.map((it) => {
      const r = mk(rows, "div", "ik-set-list__row");
      if (it.icon) icon(mk(r, "span", "ik-set-list__icon"), it.icon).setAttribute("aria-hidden", "true");
      const main = mk(r, "div", "ik-set-list__main");
      mk(main, "span", "ik-set-list__name", it.name);
      if (it.sub) {
        mk(main, "span", "ik-set-list__sub", it.sub);
        r.classList.add("has-sub");
      }
      if (it.status) mk(r, "span", "ik-set-list__status", it.status);
      if (it.menu?.length) {
        const m = mk(r, "button", "ik-icon-btn ik-set-list__menu");
        m.type = "button";
        m.setAttribute("aria-label", `More for ${it.name}`);
        icon(m, "more-horizontal");
        const acts = it.menu;
        m.addEventListener("click", (ev) => {
          const Menu = OB?.Menu;
          if (Menu) {
            const menu = new Menu();
            for (const a of acts) menu.addItem((i) => {
              i.setTitle(a.label);
              i.onClick(() => {
                void a.run();
              });
            });
            menu.showAtMouseEvent(ev);
          } else if (acts[0]) void acts[0].run();
        });
      }
      return r;
    });
    const foot = mk(el, "div", "ik-set-list__foot");
    if (items.length > max) {
      const shown3 = max - 2;
      items.slice(shown3).forEach((r) => hide(r, true));
      const all = btn(foot, `Show all (${items.length})`, "ghost sm");
      all.classList.add("ik-set-list__all");
      all.addEventListener("click", () => {
        items.forEach((r) => hide(r, false));
        all.remove();
      });
    }
    if (o.add) {
      const a = o.add;
      const b = btn(foot, a.label, "ghost sm");
      b.classList.add("ik-set-list__add");
      b.addEventListener("click", () => {
        void a.run();
      });
    }
    if (!foot.childElementCount) foot.remove();
    return el;
  }
  var SUITE_FILE = ".icor-for-life/suite.json";
  var DEFAULT_ENV_FILE = ".icor-for-life/.env";
  var KEYS_EVENT = "icor-kit:keys";
  function keychainUsable(app) {
    const s = sapp(app).secretStorage;
    return !!s && typeof s.getSecret === "function" && typeof s.setSecret === "function";
  }
  function keyStoreFrom(app, v) {
    if (!v || typeof v !== "object") return null;
    const o = v;
    if (o.where !== "secret-storage" && o.where !== "env-file") return null;
    const file = typeof o.envFile === "string" && o.envFile.trim() && !o.envFile.includes("..") ? o.envFile.trim().replace(/^\/+/, "") : DEFAULT_ENV_FILE;
    return { where: o.where === "secret-storage" && !keychainUsable(app) ? "env-file" : o.where, envFile: file };
  }
  var defaultKeyStore = (app) => ({ where: keychainUsable(app) ? "secret-storage" : "env-file", envFile: DEFAULT_ENV_FILE });
  async function readKeyStore(app, fallback) {
    const a = sapp(app).vault?.adapter;
    try {
      if (a?.exists && a.read && await a.exists(SUITE_FILE)) {
        const s = keyStoreFrom(app, JSON.parse(await a.read(SUITE_FILE))?.keys);
        if (s) return s;
      }
    } catch (e) {
      kitQuiet(e);
    }
    return keyStoreFrom(app, fallback ?? null) ?? defaultKeyStore(app);
  }
  async function writeKeyStore(app, ks) {
    const sound = keyStoreFrom(app, ks) ?? defaultKeyStore(app);
    const a = sapp(app).vault?.adapter;
    if (!a?.write) throw new Error("ICOR kit: this vault cannot be written");
    let all = {};
    try {
      if (a.exists && a.read && await a.exists(SUITE_FILE)) all = JSON.parse(await a.read(SUITE_FILE));
    } catch {
      all = {};
    }
    const dir = SUITE_FILE.split("/").slice(0, -1).join("/");
    try {
      if (a.exists && a.mkdir && !await a.exists(dir)) await a.mkdir(dir);
    } catch (e) {
      kitQuiet(e);
    }
    await a.write(SUITE_FILE, `${JSON.stringify({ ...all, keys: sound }, null, 2)}
`);
    sapp(app).workspace?.trigger?.(KEYS_EVENT, sound);
    return sound;
  }
  function onKeyStoreChange(app, owner, cb) {
    const ref = sapp(app).workspace?.on?.(KEYS_EVENT, (ks) => {
      void cb(ks);
    });
    if (ref) owner.registerEvent(ref);
  }
  var KEYCHAIN_NAME = "Obsidian's keychain";
  var keyStoreText = (ks) => ks.where === "secret-storage" ? KEYCHAIN_NAME : `A file in the vault: ${ks.envFile}`;
  var KEYS_INFO = "Every ICOR plugin keeps its keys in one place. Obsidian's keychain (Settings, Keychain) keeps them outside the vault and outside data.json. A file in the vault goes wherever the vault goes: keep it out of shared folders.";
  function keysRow(container, o) {
    const s = setRow(container, {
      name: "Keys",
      sub: keyStoreText(o.current),
      info: KEYS_INFO
    });
    const opts = [["env-file", "A file in the vault"]];
    if (keychainUsable(o.app)) opts.unshift(["secret-storage", KEYCHAIN_NAME]);
    select(s, {
      options: opts,
      value: o.current.where,
      label: "Where keys are kept",
      onChange: async (v) => {
        const ks = await writeKeyStore(o.app, { ...o.current, where: v });
        s.descEl.textContent = keyStoreText(ks);
        await o.onChange?.(ks);
      }
    });
    return s;
  }
  var SEARCH_TAB_CLASS = "ik-set-tab--search";
  function searchDefinition(row) {
    const d = { name: row.name };
    if (row.sub) d.desc = row.sub;
    if (row.aliases?.length) d.aliases = [...row.aliases];
    if (row.visible !== void 0) d.visible = row.visible;
    if (row.control) d.control = row.control;
    return d;
  }
  function drawSearchablePage(el, draw) {
    const pageIn = () => Array.from(el.children).find((c) => c.classList.contains("ik-set")) ?? null;
    const once = () => {
      pageIn()?.remove();
      el.classList.add("ik-set-tab", SEARCH_TAB_CLASS);
      void draw(el);
    };
    once();
    const win = winOf(el);
    win?.requestAnimationFrame?.(() => {
      if (!pageIn()) once();
    });
  }
  function searchableSettings(tab, o) {
    const page = { id: "ik-set-page", name: o.name, searchable: false, render: () => drawSearchablePage(tab.containerEl, o.draw) };
    const used = /* @__PURE__ */ new Set([settingKey(page, 0)]);
    const rows = searchRowsOnce(o.rows).map((row) => {
      const d = searchDefinition(row);
      const base = row.id ?? (row.group ? `${row.group} · ${row.name}` : row.name);
      let id = base;
      for (let n = 2; used.has(`id:${id}`); n++) id = `${base} #${n}`;
      used.add(`id:${id}`);
      return { id, ...d };
    });
    return [page, ...rows];
  }
  function searchRowsOnce(rows) {
    const byKey = /* @__PURE__ */ new Map();
    for (const r of rows) if (r.control) byKey.set(r.control.key, [...byKey.get(r.control.key) ?? [], r]);
    const out = [];
    for (const r of rows) {
      if (!r.control) {
        out.push(r);
        continue;
      }
      const same = byKey.get(r.control.key) ?? [r];
      const keep = same.find((x) => x.primary) ?? same[0];
      if (r !== keep) continue;
      if (same.length === 1) {
        out.push(r);
        continue;
      }
      const words = [];
      for (const x of same) for (const w of [x.name, ...x.aliases ?? []]) if (w !== keep.name && !words.includes(w)) words.push(w);
      const shown3 = (x) => x.visible === void 0 ? true : typeof x.visible === "function" ? x.visible() : x.visible;
      const merged = { ...keep, aliases: words };
      if (same.every((x) => x.visible !== void 0)) merged.visible = () => same.some(shown3);
      else delete merged.visible;
      out.push(merged);
    }
    return out;
  }
  function settingKey(d, index) {
    if (d.type === "page") return `page:${d.name ?? index}`;
    if (d.id) return `id:${d.id}`;
    if (d.control) return `ctrl:${d.control.key}`;
    if (d.name) return `name:${d.name}`;
    return `item#${index}`;
  }
  function duplicateSettingKeys(defs) {
    const dup = [];
    const seen = /* @__PURE__ */ new Set();
    defs.forEach((d, i) => {
      const label = typeof d.id === "string" ? d.id : typeof d.heading === "string" ? d.heading : `#${i}`;
      const k = d.type === "group" || d.type === "list" ? `${d.type}:${label}` : settingKey(d, i);
      if (seen.has(k)) {
        if (!dup.includes(k)) dup.push(k);
      } else seen.add(k);
      if (Array.isArray(d.items)) {
        for (const k2 of duplicateSettingKeys(d.items)) if (!dup.includes(k2)) dup.push(k2);
      }
    });
    return dup;
  }
  var SETTINGS_JARGON = [
    ["env", /\benv\b/i],
    ["data.json", /data\.json/i],
    ["keychain id", /keychain id/i],
    ["CLI", /\bCLI\b/],
    ["PATH", /\bPATH\b/],
    ["runtime", /\bruntime\b/i],
    ["schema", /\bschema\b/i],
    ["_System", /_System/],
    ["IMAP", /\bIMAP\b/i],
    ["TLS", /\bTLS\b/],
    ["iCal", /\biCal\b/i],
    ["ICS", /\bICS\b/],
    ["webcal", /\bwebcal\b/i],
    ["client ID", /client ID/i],
    ["moment tokens", /moment tokens?/i],
    ["SVG", /\bSVG\b/],
    ["JSON", /\bJSON\b/],
    ["Electron", /\bElectron\b/],
    ["WebGL", /\bWebGL\b/i],
    ["DOM", /\bDOM\b/],
    ["pty", /\bpty\b/i],
    ["chords", /\bchords?\b/i],
    ["subtree", /\bsubtrees?\b/i],
    ["outdent", /\boutdent/i]
  ];
  function jargonIn(text) {
    return SETTINGS_JARGON.filter(([, re]) => re.test(text)).map(([w]) => w);
  }

  // kit/controls.ts
  function segStep(i, disabled, key) {
    const n = disabled.length;
    if (!n) return -1;
    const ok = (j) => j >= 0 && j < n && !disabled[j];
    if (key === "Home") {
      for (let j = 0; j < n; j++) if (ok(j)) return j;
      return -1;
    }
    if (key === "End") {
      for (let j = n - 1; j >= 0; j--) if (ok(j)) return j;
      return -1;
    }
    const d = key === "ArrowRight" || key === "ArrowDown" ? 1 : key === "ArrowLeft" || key === "ArrowUp" ? -1 : 0;
    if (!d) return -1;
    for (let k = 1; k <= n; k++) {
      const j = (((i < 0 ? d > 0 ? -1 : 0 : i) + d * k) % n + n) % n;
      if (ok(j)) return j;
    }
    return -1;
  }
  function segKeyTip(label, key, tip2) {
    const k = (key ?? "").trim();
    return k ? `${tip2 || label} · ${k.replace(/^Mod\+/i, isMac2() ? "⌘" : "Ctrl+")}` : tip2 || label;
  }
  var isMac2 = () => {
    try {
      return /Mac|iPhone|iPad/.test(mainWin()?.navigator?.platform ?? "");
    } catch {
      return false;
    }
  };
  var segUid = 0;
  var refocus = { id: "", until: 0 };
  function segmentedControl(parent, spec) {
    const doc = docOf(parent);
    const role = spec.role ?? "tablist";
    const itemRole = role === "tablist" ? "tab" : "radio";
    const on = role === "tablist" ? "aria-selected" : "aria-checked";
    const el = newEl(doc, "div");
    el.className = ["ik-seg", spec.icons ? "ik-seg--icons" : "", spec.size === "sm" ? "ik-seg--sm" : "", spec.fill ? "ik-seg--fill" : "", spec.scroll ? "ik-seg--scroll" : "", spec.cls ?? ""].filter(Boolean).join(" ");
    el.setAttribute("role", role);
    const nameEl = newEl(doc, "span");
    nameEl.id = `ik-seg-${++segUid}`;
    nameEl.hidden = true;
    nameEl.textContent = spec.label;
    el.appendChild(nameEl);
    el.setAttribute("aria-labelledby", nameEl.id);
    if (spec.id) el.dataset.segId = spec.id;
    parent.appendChild(el);
    let value = spec.value;
    const buttons = [];
    for (const o of spec.options) {
      const b = newEl(doc, "button");
      b.type = "button";
      const iconOnly = !!(spec.icons || o.iconOnly) && !!o.icon;
      b.className = ["ik-seg__opt", iconOnly ? "ik-seg__opt--icon" : "", o.cls ?? ""].filter(Boolean).join(" ");
      b.setAttribute("role", itemRole);
      b.dataset.value = o.value;
      if (o.icon) {
        const i = newEl(doc, "span");
        i.className = "ik-seg__icon";
        i.setAttribute("aria-hidden", "true");
        b.appendChild(i);
        drawIcon(i, o.icon);
      }
      const l = newEl(doc, "span");
      l.className = "ik-seg__label";
      l.textContent = o.label;
      b.appendChild(l);
      if (o.count !== void 0 && o.count !== "") {
        const c = newEl(doc, "span");
        c.className = "ik-seg__count";
        c.textContent = String(o.count);
        b.appendChild(c);
      }
      if (o.key) b.setAttribute("aria-keyshortcuts", o.key);
      if (iconOnly) {
        b.setAttribute("aria-label", o.tip || o.label);
        if (o.key) b.title = segKeyTip(o.label, o.key, o.tip);
      } else if (o.key || o.tip) b.title = segKeyTip(o.label, o.key, o.tip);
      if (o.disabled) b.setAttribute("aria-disabled", "true");
      if (role === "tablist" && spec.controls) b.setAttribute("aria-controls", `${spec.controls}-${o.value}`);
      b.addEventListener("click", (ev) => choose(o.value, ev));
      el.appendChild(b);
      buttons.push(b);
    }
    const paint = () => {
      const at = buttons.findIndex((b) => b.dataset.value === value);
      const stop = at >= 0 ? at : buttons.findIndex((b) => b.getAttribute("aria-disabled") !== "true");
      buttons.forEach((b, i) => {
        const sel = b.dataset.value === value;
        b.setAttribute(on, String(sel));
        b.classList.toggle("is-sel", sel);
        b.tabIndex = i === stop ? 0 : -1;
      });
    };
    const choose = (v, ev) => {
      const b = buttons.find((x) => x.dataset.value === v);
      if (!b || b.getAttribute("aria-disabled") === "true") return;
      const changed = v !== value;
      value = v;
      paint();
      if (spec.id && ev.type === "keydown") {
        refocus.id = spec.id;
        refocus.until = Date.now() + 1500;
      }
      if (changed) void spec.onChange(v, ev);
    };
    el.addEventListener("keydown", (ev) => {
      if (ev.defaultPrevented || ev.altKey || ev.metaKey || ev.ctrlKey) return;
      if (role === "tablist" && (ev.key === "ArrowUp" || ev.key === "ArrowDown")) return;
      const i = buttons.indexOf(doc.activeElement);
      if (i < 0) return;
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        ev.stopPropagation();
        choose(buttons[i]?.dataset.value ?? "", ev);
        return;
      }
      const n = segStep(i, buttons.map((b) => b.getAttribute("aria-disabled") === "true"), ev.key);
      if (n < 0) return;
      ev.preventDefault();
      ev.stopPropagation();
      buttons.forEach((b, j) => {
        b.tabIndex = j === n ? 0 : -1;
      });
      const to = buttons[n];
      if (!to) return;
      to.focus();
      if (!spec.manual) choose(to.dataset.value ?? "", ev);
    });
    el.tabIndex = -1;
    el.addEventListener("focus", () => {
      buttons.find((b) => b.tabIndex === 0)?.focus();
    });
    paint();
    if (spec.id && refocus.id === spec.id && Date.now() < refocus.until) {
      refocus.id = "";
      const put = () => {
        const b = buttons.find((x) => x.tabIndex === 0);
        if (b && b.isConnected) b.focus();
      };
      try {
        winOf(parent).requestAnimationFrame(put);
      } catch {
        put();
      }
    }
    return {
      el,
      value: () => value,
      set(v) {
        value = v;
        paint();
      },
      focus() {
        buttons.find((b) => b.tabIndex === 0)?.focus();
      }
    };
  }
  function workStateOf(state) {
    const s = String(state ?? "");
    if (s === "waiting") return "paused";
    return ["captured", "open", "started", "paused", "done", "logged", "dropped"].includes(s) ? s : "open";
  }
  function statusGlyph(el, state, o = {}) {
    return kitStatus(el, workStateOf(state), o.title);
  }
  var isSettingHost = (h) => !!h.controlEl && !!h.settingEl;
  function segmented(host, o) {
    if (isSettingHost(host) && !segFits(o.options.map(([, l]) => l))) host.settingEl.classList.add("ik-set-row--stack");
    return segmentedControl(isSettingHost(host) ? host.controlEl : host, {
      label: o.label ?? "Choose one",
      role: "radiogroup",
      cls: "ik-set-seg",
      value: o.value,
      options: o.options.map(([value, label]) => ({ value, label })),
      onChange: (v) => o.onChange(v)
    }).el;
  }

  // kit/context.ts
  var CONTEXT_VIEW_TYPE = "icor-context";
  var CONTEXT_API = 1;
  var CONTEXT_CLAIM_ORDER = ["icor-for-life-objects", "icor-for-life-planner", "icor-for-life-focus", "icor-for-life-journal", "icor-for-life-chat"];
  var CONTEXT_ICON = "scan-text";
  var AUTO_OPEN_KEY = "icor-context:auto-open";
  var rankOf = (owner) => {
    const i = CONTEXT_CLAIM_ORDER.indexOf(owner);
    return i < 0 ? CONTEXT_CLAIM_ORDER.length : i;
  };
  function claimWinner(owner, candidates) {
    if (owner) return null;
    let best = null;
    for (const c of candidates) if (best === null || rankOf(c) < rankOf(best)) best = c;
    return best;
  }
  function contextApiOk(spec, api = CONTEXT_API) {
    if (!spec || typeof spec !== "object") return false;
    const s = spec;
    const views = s.views;
    return typeof s.id === "string" && !!s.id && typeof s.owner === "string" && typeof s.label === "string" && typeof s.render === "function" && (views === "*" || Array.isArray(views) && views.every((v) => typeof v === "string")) && (s.api === void 0 || typeof s.api === "number" && s.api <= api);
  }
  function partsFor(parts, viewType, ctx, api = CONTEXT_API) {
    const out = [];
    for (const p of parts) {
      if ((p.api ?? 1) > api) continue;
      if (p.views !== "*" && !p.views.includes(viewType)) continue;
      let ok = true;
      if (p.applies && ctx) {
        try {
          ok = !!p.applies(ctx);
        } catch {
          ok = false;
        }
      }
      if (ok) out.push(p);
    }
    return out.sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
  }
  function frontPart(ids, remembered, forced) {
    if (forced && ids.includes(forced)) return forced;
    if (remembered && ids.includes(remembered)) return remembered;
    return ids[0] ?? null;
  }
  function barFor(n) {
    return n >= 2 ? "segments" : n === 1 ? "label" : "none";
  }
  var PRESS_HOLD_MS = 1500;
  function openDecision(o) {
    const selecting = o.trigger === "click" || o.trigger === "key";
    if (!selecting) return { expand: false, reveal: false, announce: false };
    if (o.mobile) {
      const go = !!o.noPage;
      return { expand: go && o.collapsed, reveal: go, announce: go };
    }
    if (!o.autoOpen) return { expand: false, reveal: false, announce: false };
    return { expand: o.collapsed, reveal: !o.inFront || o.collapsed, announce: true };
  }
  var EMPTY_WORDS = {
    canvas: "a canvas",
    graph: "the graph",
    localgraph: "the graph",
    pdf: "a PDF",
    image: "a picture",
    audio: "a recording",
    video: "a video",
    empty: "an empty tab",
    "release-notes": "the release notes",
    search: "the search",
    webviewer: "a web page",
    "file-explorer": "the files",
    bookmarks: "the bookmarks",
    "all-properties": "the properties",
    tag: "the tags",
    markdown: "this note",
    bases: "a base",
    "icor-for-life-planner-board": "the Planner",
    "icor-for-life-planner-task": "a Planner task",
    "icor-for-life-planner-projects": "Projects",
    "icor-for-life-planner-week": "the week",
    "icor-for-life-planner-tray": "the Agenda",
    "icor-focus-view": "Focus",
    "icor-focus-inbox": "the Focus inbox",
    "icor-for-life-journal": "the Journal",
    "icor-for-life-journal-past": "the Journal",
    "icor-for-life-ink": "Handwriting",
    "icor-pdf-highlights": "the highlights",
    "icor-canvases": "the canvases",
    "icor-sqlite-viewer-browser": "a database",
    "icor-sqlite-viewer-dashboards": "the dashboards",
    "icor-sqlite-viewer-json": "a JSON file",
    "icor-chat-view": "a chat",
    "icor-chat-group-view": "a group chat",
    "icor-chat-bots-view": "the bots",
    "icor-chat-bot-details-view": "a bot",
    "icor-chat-subagent-view": "a helper's work",
    "icor-for-life-terminal": "the terminal",
    "icor-folder-place": "a folder",
    "icor-html-view": "a page",
    "myicor-dashboard": "myICOR",
    "micor-room-dash": "a room"
  };
  function emptyWords(viewType, kind) {
    if (kind && kind.trim()) return kind.trim();
    return viewType && EMPTY_WORDS[viewType] || "this tab";
  }
  function viewKindOf(view) {
    const k = view && typeof view === "object" ? view.icorContextKind : void 0;
    try {
      const v = typeof k === "function" ? k.call(view) : k;
      return typeof v === "string" ? v.trim() : "";
    } catch (e) {
      kitQuiet(e);
      return "";
    }
  }
  function subjectName(viewType, displayText) {
    if (!viewType || viewType === "empty") return "";
    return String(displayText ?? "").replace(/\s+/g, " ").trim();
  }
  function segmentStep(i, n, key) {
    if (n <= 0) return -1;
    if (key === "[") return Math.max(0, i - 1);
    if (key === "]") return Math.min(n - 1, i + 1);
    return i;
  }
  function stepIndex(i, n, key) {
    if (n <= 0) return -1;
    if (key === "Home") return 0;
    if (key === "End") return n - 1;
    if (key === "ArrowDown") return Math.min(n - 1, i + 1);
    if (key === "ArrowUp") return Math.max(0, i - 1);
    return i;
  }
  function hintsFor(dataHints, head, mac, max = 3) {
    if (dataHints) return dataHints.split(";").map((h) => h.split(":")).filter((p) => p.length === 2).map(([k = "", v = ""]) => [k, v]).slice(0, max);
    void mac;
    if (head) return [["↑↓", "move"], ["←→", "fold"], ["esc", "back"]];
    return [["↑↓", "move"], [".", "menu"], ["esc", "back"]];
  }
  var autoOpenFrom = (v) => !(v === false || v === "false");
  var mainWin = () => typeof window === "undefined" ? null : window;
  var STAND_IN = {};
  var kitHome = () => mainWin() ?? STAND_IN;
  var home = () => kitHome();
  var fire = (name, detail = {}) => {
    try {
      home().dispatchEvent(new CustomEvent(name, { detail }));
    } catch (e) {
      kitQuiet(e);
    }
  };
  function contextRegistry(version) {
    const w = home();
    if (w.icorContext && typeof w.icorContext.part === "function") return w.icorContext;
    const reg = {
      api: CONTEXT_API,
      kit: version,
      owner: null,
      parts: /* @__PURE__ */ new Map(),
      candidates: /* @__PURE__ */ new Map(),
      day: /* @__PURE__ */ new Map(),
      part(spec) {
        if (!contextApiOk(spec, reg.api)) {
          console.warn(`ICOR kit: a Context part (${String(spec?.id)}) does not have the contract's shape or needs a newer contract; not drawn`);
          return { refresh() {
          }, show() {
          }, dispose() {
          } };
        }
        reg.parts.set(spec.id, spec);
        fire("icor-context:refresh", { parts: true });
        return {
          refresh: () => fire("icor-context:refresh", { part: spec.id }),
          show: (o = {}) => fire("icor-context:show", { part: spec.id, open: o.open !== false, title: o.title ?? "", noPage: !!o.noPage }),
          dispose: () => {
            if (reg.parts.get(spec.id) === spec) {
              reg.parts.delete(spec.id);
              fire("icor-context:refresh", { parts: true });
            }
          }
        };
      }
    };
    w.icorContext = reg;
    const q = w.icorContextQueue;
    if (Array.isArray(q)) {
      for (const s of q.splice(0)) reg.part(s);
    }
    return reg;
  }
  function contextPartWith(plugin, version, spec) {
    const full = { ...spec, owner: spec.owner ?? plugin.manifest.id };
    const h = contextRegistry(version).part(full);
    plugin.register(() => h.dispose());
    return h;
  }
  function contextAutoOpen(app) {
    return autoOpenFrom(app.loadLocalStorage?.(AUTO_OPEN_KEY));
  }
  function setContextAutoOpen(app, on) {
    app.saveLocalStorage?.(AUTO_OPEN_KEY, on ? "true" : "false");
    fire("icor-context:setting", { autoOpen: on });
  }
  function mk2(parent, tag, cls, text) {
    const e = newEl(parent, tag);
    if (cls) e.className = cls;
    if (text !== void 0) e.textContent = text;
    parent.appendChild(e);
    return e;
  }
  var shown2 = (el) => el.getClientRects().length > 0;
  var isMacNow = () => kitObsidian()?.Platform?.isMacOS ?? /Mac/.test(mainWin()?.navigator?.platform ?? "");
  var isMobileNow = () => !!kitObsidian()?.Platform?.isMobile || mainWin()?.icorContextForceMobile === true;
  var FRONT_KEY = "icor-context:front";
  var MIGRATED_KEY = "icor-context:migrated";
  var TRAY = "icor-for-life-planner-tray";
  var OLD_CONNECTIONS = "icor-for-life-connections";
  function sameFollow(a, b) {
    return !!a && a.leaf === b.leaf && a.path === b.path && a.kind === b.kind;
  }
  var FollowGate = class {
    last = null;
    drew(now) {
      this.last = now;
    }
    shouldDraw(now) {
      return !sameFollow(this.last, now);
    }
  };
  var PressHold = class {
    held = /* @__PURE__ */ new Map();
    press(v) {
      if (this.held.has(v)) return false;
      this.held.set(v, { all: false, parts: /* @__PURE__ */ new Set(), sections: /* @__PURE__ */ new Map() });
      return true;
    }
    holding(v) {
      return this.held.has(v);
    }
    owe(v, only, section) {
      const h = this.held.get(v);
      if (!h) return false;
      if (only && section) {
        let s = h.sections.get(only);
        if (!s) h.sections.set(only, s = /* @__PURE__ */ new Set());
        s.add(section);
      } else if (only) h.parts.add(only);
      else h.all = true;
      return true;
    }
    letGo(v) {
      const h = this.held.get(v);
      if (!h) return null;
      this.held.delete(v);
      const sections = h.all ? [] : [...h.sections].filter(([part]) => !h.parts.has(part)).map(([part, ids]) => [part, [...ids]]);
      return { all: h.all, parts: h.all ? [] : [...h.parts], ...sections.length ? { sections } : {} };
    }
  };
  var CONTEXT_DAY_PART = "day";
  var RefreshQueue = class {
    all = false;
    parts = /* @__PURE__ */ new Set();
    sections = /* @__PURE__ */ new Map();
    get empty() {
      return !this.all && !this.parts.size && !this.sections.size;
    }
    add(req = {}) {
      const first = this.empty;
      if (!req.part) this.all = true;
      else if (!req.section) this.parts.add(req.part);
      else {
        let s = this.sections.get(req.part);
        if (!s) this.sections.set(req.part, s = /* @__PURE__ */ new Set());
        s.add(req.section);
      }
      return first;
    }
    take() {
      const out = {
        all: this.all,
        parts: this.all ? [] : [...this.parts],
        sections: this.all ? [] : [...this.sections].filter(([part]) => !this.parts.has(part)).map(([part, ids]) => [part, [...ids]])
      };
      this.all = false;
      this.parts = /* @__PURE__ */ new Set();
      this.sections = /* @__PURE__ */ new Map();
      return out;
    }
  };
  var CLICKABLE = '[data-row-id], button, [role="button"], [role="treeitem"], [role="tab"], [role="checkbox"], a, summary';
  function clickKeyOf(el) {
    const t = el && typeof el.closest === "function" ? el.closest(CLICKABLE) : null;
    if (!t) return null;
    const rowEl = t.closest("[data-row-id]");
    const cls = [String(t.tagName || "").toLowerCase(), ...(typeof t.className === "string" ? t.className : "").split(/\s+/).filter((c) => c && !/^(is-|mod-|has-)/.test(c)).sort()].join(".");
    return { row: rowEl ? rowEl.getAttribute("data-row-id") : null, cls, text: String(t.textContent || "").replace(/\s+/g, " ").trim() };
  }
  function matchClickKey(cands, key) {
    const exact = cands.find((c) => c.key.row === key.row && c.key.cls === key.cls && c.key.text === key.text);
    if (exact) return exact.el;
    if (key.row !== null) {
      const sameRow = cands.filter((c) => c.key.row === key.row && c.key.cls === key.cls);
      return sameRow.length === 1 ? sameRow[0]?.el ?? null : null;
    }
    const loose2 = cands.filter((c) => c.key.row === null && c.key.cls === key.cls);
    const worded = loose2.filter((c) => c.key.text === key.text);
    if (worded.length) return worded[0]?.el ?? null;
    return loose2.length === 1 ? loose2[0]?.el ?? null : null;
  }
  var CLICK_CARRY_MS = 3e3;
  function contextHostWith(plugin, vault) {
    const app = plugin.app;
    const owner = plugin.manifest.id;
    const reg = contextRegistry(vault.version);
    const w = home();
    const tryClaim = () => {
      if (claimWinner(reg.owner, reg.candidates.keys()) !== owner) return;
      claim();
    };
    reg.candidates.set(owner, tryClaim);
    const onRelease = () => w.setTimeout(tryClaim, 0);
    w.addEventListener("icor-context:release", onRelease);
    let host = null;
    const claim = () => {
      const ItemView = kitObsidian()?.ItemView;
      if (!ItemView || typeof plugin.registerView !== "function") return;
      try {
        host = startHost(plugin, vault, reg, ItemView);
      } catch (e) {
        console.error("ICOR kit: Context could not start", e);
        host = null;
      }
    };
    if (owner === CONTEXT_CLAIM_ORDER[0]) tryClaim();
    else app.workspace.onLayoutReady(() => w.setTimeout(tryClaim, 0));
    plugin.register(() => {
      w.removeEventListener("icor-context:release", onRelease);
      if (reg.candidates.get(owner) === tryClaim) reg.candidates.delete(owner);
      if (host) {
        host.release();
        host = null;
      }
    });
  }
  function startHost(plugin, vault, reg, ItemView) {
    const app = plugin.app;
    const ws = app.workspace;
    const owner = plugin.manifest.id;
    const w = home();
    const ac = new AbortController();
    const views = /* @__PURE__ */ new Set();
    let target = null;
    let kept = false;
    let forced = null;
    let back = null;
    let scope = null;
    let released = false;
    const fronts = () => {
      const v = app.loadLocalStorage?.(FRONT_KEY);
      return v && typeof v === "object" ? v : {};
    };
    const remember = (viewType, part) => {
      const f = fronts();
      f[viewType] = part;
      app.saveLocalStorage?.(FRONT_KEY, f);
    };
    const isMain = (leaf) => {
      if (!leaf?.view) return false;
      const root = leaf.getRoot?.();
      return !!root && root !== ws.leftSplit && root !== ws.rightSplit;
    };
    const alive = (leaf) => !!leaf && !!leaf.view && !!leaf.getRoot?.() && (leaf.view.containerEl?.isConnected ?? true);
    const mainLeaf = () => {
      if (target && alive(target)) return target;
      const a = ws.activeLeaf;
      if (isMain(a)) return a;
      return ws.getMostRecentLeaf?.(ws.rootSplit) ?? null;
    };
    const ctxOf = (view) => {
      const leaf = mainLeaf();
      const v = leaf?.view ?? null;
      const file = v?.file ?? null;
      const fake = w.icorDailyNow;
      const now = typeof fake === "function" ? fake() : /* @__PURE__ */ new Date();
      const day = file && file.extension !== "canvas" ? vault.dateOf(file.path) : null;
      return {
        leaf,
        view: v,
        viewType: v?.getViewType?.() ?? "",
        file: file ? { path: file.path, basename: file.basename, extension: file.extension } : null,
        isDaily: !!day,
        date: day ?? vault.todayKey(now),
        mode: isMobileNow() ? "drawer" : "sidebar",
        width: view.contentEl.clientWidth || 340,
        now,
        kept
      };
    };
    const build = (view) => {
      const c = view.contentEl;
      c.textContent = "";
      c.classList.add("icor-context-host");
      const root = mk2(c, "section", "icor-context");
      root.setAttribute("aria-label", "Context");
      root.dataset.kitVersion = vault.version;
      root.dataset.host = owner;
      root.setAttribute("data-ink-plugin", "");
      const bar = mk2(root, "div", "icor-context__bar");
      mk2(bar, "div", "icor-context__segs");
      const pin = mk2(bar, "button", "clickable-icon icor-context__pin");
      pin.type = "button";
      pin.setAttribute("aria-pressed", "false");
      pin.setAttribute("aria-label", "Keep this context");
      kitObsidian()?.setTooltip?.(pin, "Keep this context (P)");
      drawIcon(pin, "pin");
      pin.addEventListener("click", () => setKept(!kept));
      mk2(root, "div", "icor-context__body");
      const foot = mk2(root, "div", "ik-hints ik-hints--bar icor-context__foot");
      foot.hidden = true;
      const live = mk2(root, "div", "icor-context__live");
      live.setAttribute("aria-live", "polite");
      live.setAttribute("role", "status");
      wire(view, root);
      view.root = root;
      return root;
    };
    const visible = (view) => shown2(view.containerEl) || isMobileNow();
    const followed = new FollowGate();
    const followingNow = () => ({ leaf: target, path: target?.view?.file?.path ?? "", kind: target?.view?.getViewType?.() ?? "" });
    const asked = new RefreshQueue();
    let frames = [];
    const dropFrames = () => {
      for (const f of frames) f.W.cancelAnimationFrame?.(f.id);
      frames = [];
    };
    const drawAll = (only) => {
      if (!only) {
        followed.drew(followingNow());
        asked.take();
        dropFrames();
      }
      for (const v of views) draw(v, only);
    };
    const flush = () => {
      dropFrames();
      const q = asked.take();
      if (released) return;
      if (q.all) {
        drawAll();
        return;
      }
      for (const part of q.parts) drawAll(part);
      for (const [part, ids] of q.sections) for (const id of ids) for (const v of views) drawSection(v, part, id);
    };
    const ask = (req = {}) => {
      asked.add(req);
      const wins = /* @__PURE__ */ new Set();
      for (const v of views) if (v.root?.isConnected) wins.add(winOf(v.root));
      if (frames.length && frames.every((f) => !f.W.closed && wins.has(f.W))) return;
      dropFrames();
      if (!wins.size || ![...wins].every((W) => typeof W.requestAnimationFrame === "function")) {
        flush();
        return;
      }
      for (const W of wins) frames.push({ W, id: W.requestAnimationFrame(() => flush()) });
    };
    const hold = new PressHold();
    const holdTimers = /* @__PURE__ */ new Map();
    let presses = 0;
    const press = (view, W) => {
      const n = ++presses;
      const had = holdTimers.get(view);
      if (had) had.W.clearTimeout(had.id);
      hold.press(view);
      holdTimers.set(view, { W, id: W.setTimeout(() => letGo(view), PRESS_HOLD_MS), press: n });
    };
    const letGo = (view, ofPress, drawOwed = true) => {
      const t = holdTimers.get(view);
      if (t && ofPress !== void 0 && t.press !== ofPress) return;
      if (t) t.W.clearTimeout(t.id);
      holdTimers.delete(view);
      const owed = hold.letGo(view);
      if (carry?.view === view && !carry.armed) carry = null;
      if (!owed || !drawOwed || !views.has(view)) return;
      if (owed.all) draw(view);
      else {
        for (const part of owed.parts) draw(view, part);
        for (const [part, ids] of owed.sections ?? []) for (const id of ids) drawSection(view, part, id);
      }
    };
    const wiredDocs = /* @__PURE__ */ new WeakSet();
    const listenFor = (doc) => {
      if (wiredDocs.has(doc)) return;
      wiredDocs.add(doc);
      const opt = { signal: ac.signal, capture: true };
      doc.addEventListener("pointerup", () => {
        for (const [view, t] of holdTimers) t.W.setTimeout(() => letGo(view, t.press), 0);
      }, opt);
      doc.addEventListener("pointercancel", () => {
        for (const view of [...holdTimers.keys()]) letGo(view);
      }, opt);
    };
    const owe = (view, only, section) => hold.owe(view, only, section);
    const inflight = /* @__PURE__ */ new Set();
    let carry = null;
    const clickWith = (el, mods) => {
      const W = el.ownerDocument.defaultView;
      if (!W || !mods) {
        el.click();
        return;
      }
      el.dispatchEvent(new W.MouseEvent("click", { bubbles: true, cancelable: true, view: W, button: 0, detail: 1, ...mods }));
    };
    const carryTo = (view, root, tree) => {
      const c = carry;
      if (!c || c.view !== view) return;
      carry = null;
      if (!c.armed || Date.now() > c.until) return;
      const cands = [...tree.querySelectorAll(CLICKABLE)].map((el) => ({ el, key: clickKeyOf(el) }));
      const to = matchClickKey(cands, c.key);
      if (to && root.contains(to)) clickWith(to, c.mods);
    };
    const draw = (view, only) => {
      if (released) return;
      if (owe(view, only)) return;
      const root = view.root?.isConnected ? view.root : build(view);
      if (!visible(view)) {
        view.dirty = true;
        return;
      }
      view.dirty = false;
      const ctx = ctxOf(view);
      root.dataset.mode = ctx.mode;
      root.classList.toggle("is-kept", kept);
      const list2 = partsFor(reg.parts.values(), ctx.viewType, ctx, reg.api);
      const ids = list2.map((p) => p.id);
      if (forced && forced.viewType !== ctx.viewType) forced = null;
      const f = forced ? forced.part : null;
      const frontId = frontPart(ids, fronts()[ctx.viewType], f);
      const front = list2.find((p) => p.id === frontId) ?? null;
      if (only && only !== frontId && root.dataset.front === frontId && root.dataset.view === ctx.viewType) return;
      wholeDraws.set(view, (wholeDraws.get(view) ?? 0) + 1);
      sectionsAfter.delete(view);
      drawBar(root, list2, front, ctx);
      const body = root.querySelector(".icor-context__body");
      const doc = docOf(root);
      const focused = root.contains(doc.activeElement) ? doc.activeElement : null;
      const focusId = focused?.closest("[data-row-id]")?.dataset.rowId;
      const focusInBody = !!focused && body.contains(focused);
      root.dataset.front = frontId ?? "";
      root.dataset.view = ctx.viewType;
      if (!front) {
        inflight.delete(view);
        drawEmpty(body, ctx);
        return;
      }
      let sec = body.querySelector(":scope > section[data-icor-context-part]");
      const samePart = sec?.dataset.icorContextPart === front.id;
      if (!sec || !samePart) {
        body.textContent = "";
        sec = mk2(body, "section", "icor-context__part");
        sec.dataset.icorContextPart = front.id;
        sec.dataset.owner = front.owner;
        sec.setAttribute("role", "tabpanel");
        sec.id = `icor-context-panel-${front.id}`;
        sec.setAttribute("aria-label", front.label);
      }
      const tree = newEl(doc, "div");
      tree.className = "icor-context__tree";
      tree.setAttribute("role", "tree");
      tree.setAttribute("aria-label", front.label);
      const paint = () => {
        if (!sec?.isConnected) return;
        if (owe(view)) return;
        const old = sec.querySelector(":scope > .icor-context__tree");
        if (old) old.replaceWith(tree);
        else sec.appendChild(tree);
        inflight.delete(view);
        roving(root);
        if (focusInBody) {
          const rows = items(root);
          const at = focusId && rows.find((r) => r.dataset.rowId === focusId) || rows[0];
          if (at) focusItem(root, at);
          else root.querySelector('.icor-context__seg[aria-selected="true"], .icor-context__pin')?.focus();
        }
        hintsUpdate(root);
        carryTo(view, root, tree);
        const again = sectionsAfter.get(view);
        if (again?.size) {
          sectionsAfter.delete(view);
          for (const id of again) drawSection(view, front.id, id);
        }
      };
      let done;
      try {
        done = front.render(tree, ctx);
      } catch (e) {
        console.error(`ICOR kit: the Context part ${front.id} failed to draw`, e);
        done = void 0;
      }
      if (done && typeof done.then === "function") {
        const token = `${front.id}:${Date.now()}:${Math.random()}`;
        sec.dataset.token = token;
        inflight.add(view);
        if (!samePart || !sec.querySelector(":scope > .icor-context__tree") && !sec.querySelector(":scope > .icor-context__skel")) skeleton(sec);
        const timer = winOf(root).setTimeout(() => {
          if (sec?.isConnected && sec.dataset.token === token) {
            inflight.delete(view);
            if (sec.querySelector(".icor-context__skel")) failed(sec, view);
          }
        }, 1e4);
        void done.then(
          () => {
            winOf(root).clearTimeout(timer);
            if (sec?.dataset.token === token) {
              if (owe(view)) return;
              for (const k of sec.querySelectorAll(":scope > .icor-context__skel")) k.remove();
              paint();
            }
          },
          (e) => {
            winOf(root).clearTimeout(timer);
            console.error(`ICOR kit: the Context part ${front.id} failed to draw`, e);
            if (sec?.isConnected && sec.dataset.token === token) {
              inflight.delete(view);
              if (carry?.view === view && !carry.armed) carry = null;
              failed(sec, view);
            }
          }
        );
      } else paint();
    };
    const wholeDraws = /* @__PURE__ */ new WeakMap();
    const sectionsAfter = /* @__PURE__ */ new WeakMap();
    const sectionDraws = /* @__PURE__ */ new WeakMap();
    let sectionSeq = 0;
    const dayTree = (root) => {
      const sec = [...root.querySelector(".icor-context__body")?.children ?? []].find((c) => c.dataset.icorContextPart === CONTEXT_DAY_PART);
      return (sec ? [...sec.children].find((c) => c.classList.contains("icor-context__tree")) : void 0) ?? null;
    };
    const sectionIn = (tree, id) => [...tree.children].find((c) => c.dataset.icorSection === id) ?? null;
    const drawSection = (view, part, id) => {
      if (released) return;
      if (part !== CONTEXT_DAY_PART) {
        draw(view, part);
        return;
      }
      if (owe(view, part, id)) return;
      const root = view.root;
      if (!root?.isConnected) {
        draw(view, part);
        return;
      }
      if (!visible(view)) {
        view.dirty = true;
        return;
      }
      if (view.dirty) {
        draw(view);
        return;
      }
      if (root.dataset.front !== part) return;
      if (inflight.has(view)) {
        let s = sectionsAfter.get(view);
        if (!s) sectionsAfter.set(view, s = /* @__PURE__ */ new Set());
        s.add(id);
        return;
      }
      const entry = reg.day.get(id);
      const tree = dayTree(root);
      const old = tree ? sectionIn(tree, id) : null;
      const ctx = ctxOf(view);
      if (!entry || !tree || !old || !ctx.isDaily || old.dataset.date !== ctx.date || root.dataset.view !== ctx.viewType) {
        draw(view, part);
        return;
      }
      const doc = docOf(root);
      const sec = newEl(doc, "div");
      sec.className = "ids-section";
      sec.dataset.icorSection = entry.id;
      sec.dataset.owner = entry.owner;
      sec.dataset.part = entry.part;
      sec.dataset.date = ctx.date;
      const whole = wholeDraws.get(view) ?? 0;
      const token = ++sectionSeq;
      let tokens = sectionDraws.get(view);
      if (!tokens) sectionDraws.set(view, tokens = /* @__PURE__ */ new Map());
      tokens.set(id, token);
      const swap = () => {
        if (released || !views.has(view) || tokens?.get(id) !== token || (wholeDraws.get(view) ?? 0) !== whole) return;
        if (owe(view, part, id)) return;
        const treeNow = view.root?.isConnected ? dayTree(view.root) : null;
        const cur = treeNow ? sectionIn(treeNow, id) : null;
        if (!treeNow || !cur || !view.root) return;
        const r = view.root;
        const focused = cur.contains(doc.activeElement) ? doc.activeElement : null;
        const focusId = focused?.closest("[data-row-id]")?.dataset.rowId;
        sec.hidden = !sec.childElementCount;
        cur.replaceWith(sec);
        const kids = [...treeNow.children];
        const any = kids.some((c) => c.dataset.icorSection !== void 0 && !c.hidden);
        const note = kids.find((c) => c.dataset.icorSection === void 0 && c.classList.contains("ids-note"));
        if (any) note?.remove();
        else if (!note) mk2(treeNow, "div", "ids-note", "Nothing for this day yet.");
        roving(r);
        if (focused) {
          const rows = items(r);
          const at = focusId && rows.find((x) => x.dataset.rowId === focusId) || rows.find((x) => sec.contains(x)) || rows[0];
          if (at) focusItem(r, at);
          else r.querySelector('.icor-context__seg[aria-selected="true"], .icor-context__pin')?.focus();
        }
        hintsUpdate(r);
      };
      let done;
      try {
        done = entry.render(sec, ctx);
      } catch (e) {
        console.error(`ICOR kit: the daily section ${id} failed to draw`, e);
        return;
      }
      if (done && typeof done.then === "function") void done.then(swap, (e) => {
        console.error(`ICOR kit: the daily section ${id} failed to draw`, e);
      });
      else swap();
    };
    const skeleton = (sec) => {
      sec.querySelector(":scope > .icor-context__tree")?.remove();
      for (const old of sec.querySelectorAll(":scope > .icor-context__skel")) old.remove();
      const s = mk2(sec, "div", "ids-skel icor-context__skel");
      s.setAttribute("aria-busy", "true");
      for (let i = 0; i < 4; i++) {
        const r = mk2(s, "div", "ids-skel__row");
        mk2(r, "span", "ik-skel ids-skel__c");
        mk2(r, "span", "ik-skel ids-skel__l").style.width = `${[72, 56, 64, 48][i % 4]}%`;
      }
    };
    const failed = (sec, view) => {
      sec.textContent = "";
      const n = mk2(sec, "div", "icor-context__failed");
      mk2(n, "span", "", "Couldn't load this");
      mk2(n, "span", "ids-sep", "·");
      const b = mk2(n, "button", "ids-link", "Try again");
      b.type = "button";
      b.addEventListener("click", () => draw(view));
    };
    const drawBar = (root, list2, front, ctx) => {
      const segs = root.querySelector(".icor-context__segs");
      const pin = root.querySelector(".icor-context__pin");
      segs.textContent = "";
      const mode = barFor(list2.length);
      segs.dataset.mode = mode;
      segs.removeAttribute("role");
      pin.hidden = mode === "none";
      pin.setAttribute("aria-pressed", String(kept));
      pin.classList.toggle("is-active", kept);
      pin.setAttribute("aria-label", kept ? "Follow the tab in front again" : "Keep this context");
      if (kept) {
        const title = front?.title?.(ctx) || front?.label2?.(ctx) || ctx.file?.basename || front?.label || "";
        mk2(segs, "span", "icor-context__label", `Kept · ${title}`);
        return;
      }
      if (mode === "label" && front) {
        let l = front.label;
        try {
          l = front.label2?.(ctx) || front.label;
        } catch (e) {
          kitQuiet(e);
        }
        mk2(segs, "span", "icor-context__label", l);
        return;
      }
      if (mode === "none") {
        const v = ctx.view;
        let name = "";
        try {
          name = subjectName(ctx.viewType, v?.getDisplayText?.());
        } catch (e) {
          kitQuiet(e);
        }
        if (name) mk2(segs, "span", "icor-context__label", name);
        return;
      }
      if (mode !== "segments") return;
      segmentedControl(segs, {
        id: "icor-context-parts",
        label: "Context parts",
        size: "sm",
        value: front?.id ?? null,
        controls: "icor-context-panel",
        options: list2.map((p) => ({ value: p.id, label: p.label, cls: "icor-context__seg" })),
        onChange: (id) => pick(ctx.viewType, id)
      });
    };
    const pick = (viewType, part, focus = false) => {
      forced = null;
      remember(viewType, part);
      drawAll();
      if (focus) {
        for (const v of views) if (v.root) winOf(v.root).requestAnimationFrame(() => {
          const r = items(v.root)[0];
          if (r) focusItem(v.root, r);
        });
      }
    };
    const drawEmpty = (body, ctx) => {
      body.textContent = "";
      const e = mk2(body, "div", "icor-context__empty");
      const ic = mk2(e, "span", "icor-context__empty-icon");
      ic.setAttribute("aria-hidden", "true");
      drawIcon(ic, CONTEXT_ICON);
      mk2(e, "div", "icor-context__empty-t", ctx.viewType ? `Nothing to show for ${emptyWords(ctx.viewType, viewKindOf(ctx.view))}` : "Nothing to show yet");
      mk2(e, "div", "icor-context__empty-l", "Context follows the tab you work in. Open a note, Focus, the Planner, Journal or a chat, and what belongs to it shows here.");
      const b = mk2(e, "button", "ik-btn ik-btn--ghost ik-btn--sm icor-context__empty-b", "Open today's note");
      b.type = "button";
      b.addEventListener("click", () => {
        app.commands?.executeCommandById?.("daily-notes");
      });
    };
    const items = (root) => [...root.querySelectorAll('.icor-context__body [role="treeitem"]')].filter(shown2);
    const roving = (root) => {
      const list2 = items(root);
      if (!list2.length) return;
      if (!list2.some((i) => i.tabIndex === 0)) {
        for (const i of list2) i.tabIndex = -1;
        const first = list2[0];
        if (first) first.tabIndex = 0;
      }
    };
    const focusItem = (root, el, quiet = false) => {
      if (!el) return;
      for (const i of root.querySelectorAll('[role="treeitem"][tabindex="0"]')) if (i !== el) i.tabIndex = -1;
      el.tabIndex = 0;
      const how = { preventScroll: true, focusVisible: !quiet };
      el.focus(how);
      el.scrollIntoView?.({ block: "nearest" });
    };
    const landing = (root) => {
      const list2 = items(root);
      return list2.find((r) => r.dataset.decision === "true") ?? list2.find((r) => r.dataset.landing === "true") ?? list2.find((r) => !r.dataset.head) ?? list2[0] ?? null;
    };
    const rowKey = (row, key) => {
      const ev = new CustomEvent("icor-daily:key", { detail: { key }, bubbles: true, cancelable: true });
      row.dispatchEvent(ev);
      return ev.defaultPrevented;
    };
    const partKey = (root, key) => {
      const id = root.dataset.front;
      const spec = id ? reg.parts.get(id) : void 0;
      const fn = spec?.keys?.[key];
      if (fn) {
        void fn();
        return true;
      }
      return false;
    };
    const onKey = (root, ev) => {
      const doc = docOf(root);
      const cur = doc.activeElement;
      if (!cur || !root.contains(cur) || cur.closest(".ids-menu")) return false;
      if (cur.matches('input, textarea, select, [contenteditable="true"]')) {
        if (ev.key === "Escape") {
          cur.blur();
          root.querySelector('[role="treeitem"][tabindex="0"]')?.focus();
          return true;
        }
        return false;
      }
      const list2 = items(root);
      const row = cur.closest('[role="treeitem"]');
      const at = row ? list2.indexOf(row) : -1;
      const mod = isMacNow() ? ev.metaKey : ev.ctrlKey;
      const key = ev.key;
      const isHead = row?.dataset.head === "part" || row?.dataset.head === "group";
      if (mod && key === "Enter") return row ? rowKey(row, "mod+enter") : false;
      if (ev.altKey || ev.metaKey || ev.ctrlKey) return false;
      if (key === "Escape") {
        goBack();
        return true;
      }
      if (key === "ArrowDown" || key === "ArrowUp" || key === "Home" || key === "End") {
        if (!row) {
          const r = key === "ArrowUp" || key === "End" ? list2[list2.length - 1] : list2[0];
          focusItem(root, r);
          return true;
        }
        focusItem(root, list2[stepIndex(at, list2.length, key)]);
        return true;
      }
      if (key === "[" || key === "]") {
        const segs = [...root.querySelectorAll(".icor-context__seg")];
        const i = segs.findIndex((s) => s.getAttribute("aria-selected") === "true");
        const n = segmentStep(i, segs.length, key);
        if (n >= 0 && n !== i) segs[n]?.click();
        if (segs.length) winOf(root).requestAnimationFrame(() => {
          const r = landing(root);
          if (r) focusItem(root, r);
        });
        return true;
      }
      if (key === "p" || key === "P") {
        if (!row || !rowKey(row, "p")) setKept(!kept);
        return true;
      }
      if (key === "ContextMenu" || key === "F10" && ev.shiftKey || key === ".") return row ? rowKey(row, "menu") : false;
      if (ev.shiftKey && key !== "?") {
        if (/^[A-Z]$/.test(key) && row && rowKey(row, key.toLowerCase())) return true;
        return false;
      }
      if (!row) return false;
      if (isHead) {
        const expanded = row.getAttribute("aria-expanded") === "true";
        const toggle = (open) => {
          row.dispatchEvent(new CustomEvent("icor-daily:fold", { detail: { open }, cancelable: true }));
          winOf(root).requestAnimationFrame(() => focusItem(root, row));
        };
        if (key === "ArrowLeft") {
          if (expanded) toggle(false);
          else focusItem(root, row.parentElement?.closest(".ids-group, .ids-part")?.querySelector(":scope > [data-head]"));
          return true;
        }
        if (key === "ArrowRight") {
          if (!expanded) toggle(true);
          else focusItem(root, list2[at + 1]);
          return true;
        }
        if (key === "Enter" || key === " ") {
          if (!rowKey(row, "enter")) toggle(!expanded);
          return true;
        }
      }
      if (key === "ArrowLeft") {
        focusItem(root, row.closest(".ids-group")?.querySelector(":scope > .ids-group__head"));
        return true;
      }
      if (key === "ArrowRight") return true;
      if (key === "Enter" || key === " ") return rowKey(row, "enter");
      if (/^[a-z]$/i.test(key)) return rowKey(row, key.toLowerCase()) || partKey(root, key.toLowerCase());
      return false;
    };
    const KEYS = [
      [[], "ArrowUp"],
      [[], "ArrowDown"],
      [[], "ArrowLeft"],
      [[], "ArrowRight"],
      [[], "Home"],
      [[], "End"],
      [[], "Enter"],
      [[], " "],
      [[], "Escape"],
      [[], "."],
      [[], "["],
      [[], "]"],
      [[], "ContextMenu"],
      [["Shift"], "F10"],
      [["Mod"], "Enter"],
      ..."abcdefghijklmnopqrstuvwxyz".split("").map((k) => [[], k])
    ];
    const pushScope = (root) => {
      const S = kitObsidian()?.Scope;
      if (!S || !app.keymap || scope) return;
      const s = new S(app.scope);
      for (const [mods, key] of KEYS) s.register(mods, key, (ev) => onKey(root, ev) ? false : true);
      app.keymap.pushScope(s);
      scope = s;
    };
    const popScope = () => {
      if (scope && app.keymap) app.keymap.popScope(scope);
      scope = null;
    };
    const hintsUpdate = (root) => {
      const h = root.querySelector(".icor-context__foot");
      if (!h) return;
      const cur = docOf(root).activeElement;
      const inside = !!cur && root.contains(cur) && (!isMobileNow() || root.dataset.keys === "1");
      root.classList.toggle("has-focus", inside);
      h.hidden = !inside;
      if (!inside || !cur) return;
      const row = cur.closest('[role="treeitem"]');
      const pairs = row ? hintsFor(row.dataset.hints, row.dataset.head === "part" || row.dataset.head === "group", isMacNow(), 4) : [["↓", "rows"], ["[ ]", "parts"], ["esc", "back"]];
      h.textContent = "";
      for (const [k, l] of pairs.slice(0, 4)) {
        const s = mk2(h, "span", "ik-hint");
        mk2(s, "kbd", "ik-key ik-key--quiet", k);
        mk2(s, "span", "ik-hint__label", l);
      }
    };
    const wire = (view, root) => {
      const sig = { signal: ac.signal };
      const W = winOf(root);
      root.addEventListener("focusin", (ev) => {
        const item = ev.target.closest('[role="treeitem"]');
        if (item && root.contains(item)) {
          for (const i of root.querySelectorAll('[role="treeitem"][tabindex="0"]')) if (i !== item) i.tabIndex = -1;
          item.tabIndex = 0;
        }
        pushScope(root);
        hintsUpdate(root);
      }, sig);
      root.addEventListener("focusout", () => W.setTimeout(() => {
        if (!root.contains(docOf(root).activeElement)) popScope();
        hintsUpdate(root);
      }, 0), sig);
      root.addEventListener("pointerdown", () => {
        if (root.dataset.keys) {
          delete root.dataset.keys;
          hintsUpdate(root);
        }
      }, sig);
      root.addEventListener("pointerdown", (ev) => {
        if (ev.button !== 0 && ev.pointerType === "mouse") return;
        const doc = docOf(root);
        listenFor(doc);
        press(view, winOf(root));
        const key = inflight.has(view) ? clickKeyOf(ev.target) : null;
        carry = key ? { view, key, stale: root.querySelector(".icor-context__body .icor-context__tree"), armed: false, until: Date.now() + CLICK_CARRY_MS } : null;
      }, sig);
      root.addEventListener("click", (ev) => {
        const c = carry;
        if (!c || c.view !== view || !inflight.has(view) || !c.stale?.contains(ev.target)) return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        c.armed = true;
        c.mods = { metaKey: ev.metaKey, ctrlKey: ev.ctrlKey, shiftKey: ev.shiftKey, altKey: ev.altKey, clientX: ev.clientX, clientY: ev.clientY };
        const target2 = ev.target;
        W.setTimeout(() => {
          if (carry === c) {
            carry = null;
            if (target2.isConnected) clickWith(target2, c.mods);
          }
        }, PRESS_HOLD_MS);
      }, { signal: ac.signal, capture: true });
      root.addEventListener("keydown", (ev) => {
        if (root.dataset.keys !== "1") {
          root.dataset.keys = "1";
          hintsUpdate(root);
        }
        if (ev.defaultPrevented || scope) return;
        if (onKey(root, ev)) {
          ev.preventDefault();
          ev.stopPropagation();
        }
      }, sig);
      root.addEventListener("icor-daily:changed", () => roving(root), sig);
      void view;
    };
    const contextLeaf = () => ws.getLeavesOfType(CONTEXT_VIEW_TYPE)[0] ?? null;
    const ensureLeaf = async () => {
      let leaf = contextLeaf();
      if (leaf) return leaf;
      leaf = placeLeaf();
      if (!leaf) return null;
      await leaf.setViewState?.({ type: CONTEXT_VIEW_TYPE, active: false });
      return leaf;
    };
    const placeLeaf = () => {
      const tray = ws.getLeavesOfType(TRAY).find((l) => l.getRoot?.() === ws.rightSplit);
      const parent = tray?.parent;
      if (tray && parent?.children && typeof ws.createLeafInParent === "function") {
        try {
          return ws.createLeafInParent(parent, parent.children.indexOf(tray) + 1);
        } catch (e) {
          kitQuiet(e);
        }
      }
      return ws.getRightLeaf?.(false) ?? null;
    };
    const isInFront = (leaf) => !!leaf?.view?.containerEl && shown2(leaf.view.containerEl) && !ws.rightSplit?.collapsed;
    const reveal = async (o) => {
      const leaf = await ensureLeaf();
      if (!leaf) return;
      const doc = mainWin()?.document;
      const active = doc?.activeElement;
      if (o.expand && ws.rightSplit?.collapsed) ws.rightSplit.expand?.();
      if (leaf.isDeferred) await leaf.loadIfDeferred?.();
      if (leaf.parent?.selectTab) leaf.parent.selectTab(leaf);
      else void ws.revealLeaf?.(leaf);
      if (active && active.isConnected && docOf(active).activeElement !== active) active.focus({ preventScroll: true });
    };
    const announce = (text) => {
      for (const v of views) {
        const live = v.root?.querySelector(".icor-context__live");
        if (!live) continue;
        live.textContent = "";
        winOf(live).setTimeout(() => {
          live.textContent = text;
        }, 30);
      }
    };
    const setKept = (on) => {
      kept = on;
      if (!on) {
        const a = ws.activeLeaf;
        if (isMain(a)) target = a;
      }
      drawAll();
    };
    const enter = async () => {
      const root = [...views].map((v) => v.root).find((r2) => r2 && shown2(r2));
      const doc = mainWin()?.document;
      if (root && doc && root.contains(doc.activeElement)) {
        goBack();
        return;
      }
      const leaf = mainLeaf();
      if (leaf) {
        const el = doc?.activeElement ?? null;
        const inLeaf = !!el && !!leaf.view?.containerEl?.contains(el);
        back = { leaf, el: inLeaf ? el : null, cursor: leaf.view?.editor?.getCursor?.() };
      }
      await reveal({ expand: true });
      const r = [...views].map((v) => v.root).find((x) => !!x && shown2(x));
      if (!r) return;
      for (const v of views) if (v.dirty) draw(v);
      winOf(r).requestAnimationFrame(() => {
        const at = landing(r);
        if (at) focusItem(r, at);
        else r.querySelector('.icor-context__seg[aria-selected="true"], .icor-context__empty-b, .icor-context__pin')?.focus();
      });
    };
    const goBack = () => {
      const leaf = back?.leaf && alive(back.leaf) ? back.leaf : mainLeaf();
      if (!leaf) return;
      ws.setActiveLeaf?.(leaf, { focus: true });
      const v = leaf.view;
      if (back?.el?.isConnected) back.el.focus({ preventScroll: true });
      else if (v?.editor) {
        v.editor.focus();
        if (back?.cursor) v.editor.setCursor(back.cursor);
      } else {
        const c = v?.contentEl;
        const doc = c ? docOf(c) : null;
        if (c && doc && !c.contains(doc.activeElement)) {
          const at = c.querySelector('[aria-current="true"], [aria-selected="true"], .is-selected[tabindex], [tabindex="0"]');
          if (at) at.focus({ preventScroll: true });
          else {
            if (!c.hasAttribute("tabindex")) c.tabIndex = -1;
            c.focus({ preventScroll: true });
          }
        }
      }
      back = null;
    };
    const host = { draw, views, letGo };
    class ContextView extends ItemView {
      root;
      dirty;
      constructor(leaf) {
        super(leaf);
        this.navigation = false;
        this.icon = CONTEXT_ICON;
      }
      getViewType() {
        return CONTEXT_VIEW_TYPE;
      }
      getDisplayText() {
        return "Context";
      }
      getIcon() {
        return CONTEXT_ICON;
      }
      async onOpen() {
        host.views.add(this);
        this.root = build(this);
        host.draw(this);
      }
      async onClose() {
        host.views.delete(this);
        host.letGo(this, void 0, false);
        popScope();
        this.contentEl.textContent = "";
      }
      onResize() {
        if (this.dirty) host.draw(this);
      }
    }
    plugin.registerView(CONTEXT_VIEW_TYPE, (leaf) => new ContextView(leaf));
    reg.owner = owner;
    const follow = (leaf) => {
      if (kept) {
        if (target && !alive(target)) {
          kept = false;
          target = null;
        } else return;
      }
      const l = leaf ?? ws.activeLeaf;
      if (isMain(l)) target = l;
      else if (!target || !alive(target)) target = ws.getMostRecentLeaf?.(ws.rootSplit) ?? null;
      if (!followed.shouldDraw(followingNow())) return;
      drawAll();
    };
    plugin.registerEvent(ws.on("active-leaf-change", (l) => follow(l)));
    plugin.registerEvent(ws.on("file-open", () => follow()));
    plugin.registerEvent(ws.on("layout-change", () => {
      if (kept && target && !alive(target)) kept = false;
      if (target && !alive(target)) target = null;
      for (const v of views) if (v.dirty && visible(v)) draw(v);
      sweepReplaced();
    }));
    plugin.registerEvent(ws.on("css-change", () => drawAll()));
    plugin.registerEvent(ws.on("resize", () => {
      for (const v of views) if (v.dirty && visible(v)) draw(v);
    }));
    const onWin = (name, fn) => w.addEventListener(name, (ev) => {
      void fn(ev.detail ?? {});
    }, { signal: ac.signal });
    onWin("icor-context:refresh", (d) => {
      if (d.parts) {
        sweepReplaced();
        ask();
      } else if (typeof d.part === "string") ask({ part: d.part, section: typeof d.section === "string" && d.section ? d.section : void 0 });
      else ask();
    });
    onWin("icor-context:show", async (d) => {
      const part = typeof d.part === "string" ? d.part : "";
      const spec = reg.parts.get(part);
      const leaf = mainLeaf();
      const vt = leaf?.view?.getViewType?.() ?? "";
      if (spec) forced = { viewType: vt, part };
      const act = ws.activeLeaf;
      if (kept && d.open && isMain(act) && act?.view?.getViewType?.() === target?.view?.getViewType?.()) {
        kept = false;
        target = act;
      }
      if (kept) {
        drawAll();
        return;
      }
      const decision = openDecision({ trigger: d.open ? "click" : "refresh", autoOpen: contextAutoOpen(app), mobile: isMobileNow(), collapsed: !!ws.rightSplit?.collapsed, inFront: isInFront(contextLeaf()), noPage: !!d.noPage });
      if (decision.reveal || decision.expand) await reveal({ expand: decision.expand });
      drawAll();
      if (decision.announce && (decision.reveal || decision.expand)) {
        const v = [...views][0];
        const title = (typeof d.title === "string" ? d.title : "") || (spec && v ? spec.title?.(ctxOf(v)) ?? "" : "");
        if (title) announce(`Context: ${title}`);
      }
    });
    onWin("icor-context:enter", () => enter());
    const sweepReplaced = () => {
      if (!ws.layoutReady) return;
      if (ws.getLeavesOfType(CONTEXT_VIEW_TYPE).length) for (const l of ws.getLeavesOfType(OLD_CONNECTIONS)) l.detach?.();
      for (const l of ws.getLeavesOfType(CONTEXT_VIEW_TYPE).slice(1)) l.detach?.();
      for (const spec of reg.parts.values()) for (const type of spec.replaces ?? []) {
        for (const l of ws.getLeavesOfType(type)) if (l.getRoot?.() === ws.rightSplit) l.detach?.();
      }
    };
    const migrate = async () => {
      const old = ws.getLeavesOfType(OLD_CONNECTIONS);
      const have = ws.getLeavesOfType(CONTEXT_VIEW_TYPE);
      if (!have.length && (old.length || app.loadLocalStorage?.(MIGRATED_KEY) !== "1")) {
        const leaf = placeLeaf();
        await leaf?.setViewState?.({ type: CONTEXT_VIEW_TYPE, active: false });
      }
      for (const l of old) l.detach?.();
      app.saveLocalStorage?.(MIGRATED_KEY, "1");
      sweepReplaced();
      target = mainLeaf();
      drawAll();
    };
    ws.onLayoutReady(() => {
      void migrate();
      w.setTimeout(() => {
        if (released) return;
        sweepReplaced();
        if (reg.lastPlace && !ws.getLeavesOfType(CONTEXT_VIEW_TYPE).length) void ensureLeaf();
        reg.lastPlace = false;
        drawAll();
      }, 600);
    });
    plugin.addCommand({ id: "context-go", name: "Context: go to (and back)", icon: CONTEXT_ICON, callback: () => {
      void enter();
    } });
    plugin.addCommand({ id: "context-keep", name: "Context: keep this context or follow again", icon: "pin", callback: () => setKept(!kept) });
    plugin.addCommand({ id: "context-open", name: "Context: show in the sidebar", icon: CONTEXT_ICON, callback: () => {
      void reveal({ expand: true });
    } });
    return {
      release() {
        released = true;
        ac.abort();
        dropFrames();
        popScope();
        reg.lastPlace = ws.getLeavesOfType(CONTEXT_VIEW_TYPE).length > 0;
        if (reg.owner === owner) reg.owner = null;
        app.commands?.removeCommand?.(`${owner}:context-go`);
        app.commands?.removeCommand?.(`${owner}:context-keep`);
        app.commands?.removeCommand?.(`${owner}:context-open`);
        w.setTimeout(() => fire("icor-context:release", { from: owner }), 0);
      }
    };
  }
  function contextSettingRow(container, app, toggleRow2) {
    const sub = "A click or Enter shows the item in Context, even when folded";
    const o = {
      name: "Open the sidebar when I select something",
      sub,
      info: "One value for every ICOR plugin on this device. Arrow keys never open the sidebar; with this off, Context still follows while it shows, and ⌘⇧J goes there.",
      desc: sub,
      value: contextAutoOpen(app),
      onChange: (v) => setContextAutoOpen(app, v)
    };
    if (toggleRow2) {
      toggleRow2(container, o);
      return;
    }
    const row = mk2(container, "label", "ik-set-row icor-context-setting");
    const box = mk2(row, "input");
    box.type = "checkbox";
    box.checked = o.value;
    box.addEventListener("change", () => o.onChange(box.checked));
    mk2(row, "span", "", o.name);
  }
  var contextEnter = () => fire("icor-context:enter");

  // kit/daily.ts
  var SIDE_PARTS = ["agenda", "focus", "journal"];
  var PART_TITLES = { agenda: "Agenda", focus: "Focus", journal: "Journal" };
  function foldOpen(rec, today, dflt, automatic = false) {
    if (!rec) return dflt;
    if (automatic && rec.day !== today) return dflt;
    return rec.open;
  }
  function landingRow(rows, last, today) {
    if (last && last.day === today && rows.some((r) => r.id === last.id)) return last.id;
    return rows.find((r) => r.decision)?.id ?? rows.find((r) => r.highlight)?.id ?? rows.find((r) => r.head)?.id ?? rows[0]?.id ?? null;
  }
  function isDailyName(basename, format, moment) {
    const f = format || "YYYY-MM-DD";
    if (moment) {
      const m = moment(basename, f, true);
      return m.isValid() ? m.format("YYYY-MM-DD") : null;
    }
    return f === "YYYY-MM-DD" && /^\d{4}-\d{2}-\d{2}$/.test(basename) ? basename : null;
  }
  var todayKey = (now = /* @__PURE__ */ new Date()) => `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  function newerKit(a, b) {
    const pa = a.split(".").map(Number), pb = b.split(".").map(Number);
    for (let i = 0; i < 3; i++) if ((pa[i] ?? 0) !== (pb[i] ?? 0)) return (pa[i] ?? 0) - (pb[i] ?? 0);
    return 0;
  }
  var CLAIM_ORDER = ["icor-for-life-objects", "icor-for-life-planner", "icor-for-life-focus", "icor-for-life-journal"];
  function outranks(v, owner, cur) {
    if (!cur) return true;
    const d = newerKit(v, cur.version);
    if (d) return d > 0;
    const rank = (o) => {
      const i = CLAIM_ORDER.indexOf(o);
      return i < 0 ? CLAIM_ORDER.length : i;
    };
    return rank(owner) < rank(cur.owner);
  }
  function mk3(parent, tag, cls, text) {
    const e = newEl(parent, tag);
    if (cls) e.className = cls;
    if (text !== void 0) e.textContent = text;
    parent.appendChild(e);
    return e;
  }
  var seq2 = 0;
  var uid2 = (what) => `ids-${what}-${Date.now().toString(36)}-${++seq2}`;
  var icon2 = (el, id) => drawIcon(el, id);
  var isMacNow2 = () => kitObsidian()?.Platform?.isMacOS ?? /Mac/.test(mainWin()?.navigator?.platform ?? "");
  function sideRow(parent, o) {
    const two2 = !!o.sub;
    const kind = o.kind ?? "task";
    const r = mk3(parent, "div", `ids-row ids-row--${kind}${two2 ? " is-two" : ""}${o.done ? " is-done" : ""}${o.past ? " is-past" : ""}${o.cls ? ` ${o.cls}` : ""}`);
    r.setAttribute("role", "treeitem");
    r.setAttribute("aria-level", parent.closest(".ids-group") ? "3" : "2");
    r.tabIndex = -1;
    r.dataset.rowId = o.id;
    if (o.decision) r.dataset.decision = "true";
    if (o.highlight) r.dataset.highlight = "true";
    if (o.path) r.dataset.path = o.path;
    if (o.hints) r.dataset.hints = o.hints;
    const actions = o.menu ? "Actions: press period" : "";
    const desc = [o.description, actions].filter(Boolean).join(". ");
    if (desc) r.setAttribute("aria-description", desc);
    if (o.time !== void 0) mk3(r, "span", "ids-tm", o.time);
    const g = o.glyph ?? (kind === "task" ? o.done ? "done" : "open" : "none");
    if (typeof g === "string" && WORK_STATES.includes(g)) {
      const st = mk3(r, "span", `ids-st is-${g}${g === "done" ? " is-done" : ""}`);
      st.setAttribute("aria-hidden", "true");
      kitStatus(st, g);
      if (o.onGlyph) st.addEventListener("click", (ev) => {
        ev.stopPropagation();
        o.onGlyph?.();
      });
    } else if (g === "quote") {
      mk3(r, "span", "ids-q", "“").setAttribute("aria-hidden", "true");
    } else if (typeof g === "object") {
      const gi = mk3(r, "span", "ids-gi");
      gi.setAttribute("aria-hidden", "true");
      icon2(gi, g.icon);
    }
    const main = mk3(r, "span", "ids-row__main");
    mk3(main, "span", "ids-row__t", o.title);
    if (o.sub) {
      const sub = mk3(main, "span", "ids-row__sub");
      if (o.subIcon) icon2(mk3(sub, "span", "ids-si"), o.subIcon);
      if (typeof o.sub === "string") sub.appendChild(docOf(sub).createTextNode(o.sub));
      else o.sub(sub);
    }
    if (o.action && o.menu) {
      const b = mk3(r, "button", "ik-btn ik-btn--sm ids-act");
      b.type = "button";
      b.tabIndex = -1;
      b.appendChild(docOf(b).createTextNode(o.action));
      icon2(mk3(b, "span", "ids-act__cv"), "chevron-down");
      b.setAttribute("aria-haspopup", "menu");
      b.addEventListener("click", (ev) => {
        ev.stopPropagation();
        sideMenu(r, o.menu?.() ?? { items: [] });
      });
    } else if (o.meta || o.metaIcon) {
      const m = mk3(r, "span", `ids-row__m${o.hover?.length ? " ids-hide-on-hover" : ""}`);
      if (o.metaIcon) icon2(mk3(m, "span", "ids-mi"), o.metaIcon);
      if (o.meta) m.appendChild(docOf(m).createTextNode(o.meta));
    }
    if (o.hover?.length && !(o.action && o.menu)) {
      const h = mk3(r, "span", "ids-hov");
      for (const a of o.hover) {
        const b = mk3(h, "button", "clickable-icon ids-hov__b");
        b.type = "button";
        b.tabIndex = -1;
        b.setAttribute("aria-label", a.label);
        kitObsidian()?.setTooltip?.(b, a.label);
        icon2(b, a.icon);
        b.addEventListener("click", (ev) => {
          ev.stopPropagation();
          a.run(ev);
        });
      }
    }
    if (o.onOpen) {
      r.classList.add("is-clickable");
      r.addEventListener("click", (ev) => o.onOpen?.(ev));
    }
    r.addEventListener("icor-daily:key", (ev) => {
      const key = ev.detail?.key;
      if (key === "menu" && o.menu) {
        ev.preventDefault();
        sideMenu(r, o.menu());
        return;
      }
      if (key === "enter" && o.onOpen) {
        ev.preventDefault();
        o.onOpen(new KeyboardEvent("keydown", { key: "Enter" }));
        return;
      }
      const k = key ? o.keys?.[key] : void 0;
      if (k) {
        ev.preventDefault();
        k();
      }
    });
    return r;
  }
  var localFolds = () => ({
    get: (id) => {
      try {
        const v = JSON.parse(mainWin()?.localStorage?.getItem(`icor-daily:fold:${id}`) ?? "null");
        return v ?? void 0;
      } catch {
        return void 0;
      }
    },
    set: (id, rec) => {
      try {
        mainWin()?.localStorage?.setItem(`icor-daily:fold:${id}`, JSON.stringify(rec));
      } catch (e) {
        kitQuiet(e);
      }
    }
  });
  function sideGroup(parent, o) {
    const store = o.store ?? localFolds();
    const today = todayKey(o.ctx?.now);
    const automatic = typeof o.open === "function";
    const dflt = typeof o.open === "function" ? o.open() : o.open !== false;
    let open = foldOpen(store.get(o.id), today, dflt, automatic);
    let pending = false;
    if (!open && automatic && o.ctx?.held.has(o.id)) {
      open = true;
      pending = true;
    }
    const g = mk3(parent, "div", `ids-group${open ? "" : " is-folded"}`);
    g.dataset.groupId = o.id;
    if (o.dock) g.dataset.dock = o.dock;
    const head = mk3(g, "div", "ids-group__head");
    const rowsId = uid2(`g-${o.id}`);
    head.setAttribute("role", "treeitem");
    head.setAttribute("aria-level", "2");
    head.setAttribute("aria-expanded", String(open));
    head.setAttribute("aria-controls", rowsId);
    head.tabIndex = -1;
    head.dataset.head = "group";
    head.dataset.rowId = `group:${o.id}`;
    const cv = mk3(head, "span", "ids-cv");
    icon2(cv, "chevron-down");
    if (o.icon) icon2(mk3(head, "span", "ids-gi"), o.icon);
    mk3(head, "span", "ids-group__t", o.title);
    if (o.count !== void 0 && o.count !== "") mk3(head, "span", "ids-group__ct", String(o.count));
    const note = o.foldedNote ? mk3(head, "span", "ids-group__note", o.foldedNote) : null;
    if (o.action) {
      const b = mk3(head, "button", "ik-btn ik-btn--sm ids-group__act");
      b.type = "button";
      b.tabIndex = -1;
      b.textContent = o.action.label;
      b.addEventListener("click", (ev) => {
        ev.stopPropagation();
        o.action?.run();
      });
    } else if (o.end) mk3(head, "span", "ids-group__end", o.end);
    const rows = mk3(g, "div", "ids-group__rows");
    rows.id = rowsId;
    rows.setAttribute("role", "group");
    const set = (v, remember) => {
      open = v;
      g.classList.toggle("is-folded", !v);
      head.setAttribute("aria-expanded", String(v));
      if (note) note.hidden = v;
      if (remember) store.set(o.id, { open: v, day: today });
      g.dispatchEvent(new CustomEvent("icor-daily:changed", { bubbles: true }));
    };
    if (note) note.hidden = open;
    head.addEventListener("click", () => set(!open, true));
    head.addEventListener("icor-daily:fold", (ev) => {
      ev.preventDefault();
      set(ev.detail.open, true);
    });
    if (pending) {
      const later = () => {
        if (!g.matches(":hover") && !g.contains(docOf(g).activeElement)) set(false, false);
      };
      g.addEventListener("pointerleave", later);
      g.addEventListener("focusout", () => winOf(g).setTimeout(later, 0));
    }
    return { el: g, rows, open };
  }
  function sideNote(parent, text) {
    const n = mk3(parent, "div", "ids-note");
    if (typeof text === "string") n.textContent = text;
    else text(n);
    return n;
  }
  function sideSkeleton(parent, o = {}) {
    const s = mk3(parent, "div", "ids-skel");
    s.setAttribute("aria-busy", "true");
    if (o.card) mk3(s, "div", "ik-skel ik-skel--card ids-skel__card");
    for (let i = 0; i < (o.rows ?? 3); i++) {
      const r = mk3(s, "div", "ids-skel__row");
      mk3(r, "span", "ik-skel ids-skel__c");
      mk3(r, "span", "ik-skel ids-skel__l").style.width = `${[72, 56, 64, 48][i % 4]}%`;
    }
    return s;
  }
  var openMenu = null;
  function sideMenu(row, m) {
    openMenu?.close(false);
    const panel = row.closest(".icor-context, .ids-panel, .icor-agenda");
    if (!panel || !m.items.length) return null;
    const doc = docOf(row);
    const el = mk3(panel, "div", "ids-menu");
    el.setAttribute("role", "menu");
    if (m.title) el.setAttribute("aria-label", m.title);
    if (m.title) mk3(el, "div", "ids-menu__label", m.title);
    const items = [];
    const keyed = /* @__PURE__ */ new Map();
    for (const it of m.items) {
      if (it.sep) {
        mk3(el, "div", "ids-menu__sep").setAttribute("role", "separator");
        continue;
      }
      if (it.title) {
        mk3(el, "div", "ids-menu__label", it.title);
        continue;
      }
      const i = mk3(el, "div", "ids-menu__item");
      i.setAttribute("role", "menuitem");
      i.tabIndex = -1;
      if (it.icon) icon2(mk3(i, "span", "ids-menu__icon"), it.icon);
      mk3(i, "span", "ids-menu__t", it.label ?? "");
      if (it.hint) mk3(i, "span", "ids-menu__hint", it.hint);
      if (it.key) {
        const k = mk3(i, "kbd", "ik-key ik-key--bare ids-menu__key", it.key === "mod+enter" ? isMacNow2() ? "⌘↵" : "Ctrl+↵" : it.key.toUpperCase());
        k.setAttribute("aria-hidden", "true");
        keyed.set(it.key.toLowerCase(), it);
      }
      i.addEventListener("click", (ev) => {
        ev.stopPropagation();
        run(it);
      });
      i.addEventListener("pointermove", () => i.focus({ preventScroll: true }));
      items.push(i);
    }
    const pr = panel.getBoundingClientRect(), rr = row.getBoundingClientRect();
    const h = el.offsetHeight || 260;
    const below = rr.bottom + 4 - pr.top;
    const top = below + h <= pr.height - 8 ? below : Math.max(8, rr.top - pr.top - h - 4);
    el.style.top = `${Math.round(top)}px`;
    const close = (back = true) => {
      el.remove();
      doc.removeEventListener("pointerdown", outside2, true);
      if (openMenu?.el === el) openMenu = null;
      if (back && row.isConnected) row.focus();
    };
    const run = (it) => {
      close(true);
      void it.run?.();
    };
    const outside2 = (ev) => {
      if (!el.contains(ev.target)) close(false);
    };
    doc.addEventListener("pointerdown", outside2, true);
    el.addEventListener("keydown", (ev) => {
      const at = items.indexOf(doc.activeElement);
      if (ev.key === "ArrowDown" || ev.key === "ArrowUp" || ev.key === "Home" || ev.key === "End") {
        items[stepIndex(at < 0 ? -1 : at, items.length, at < 0 && ev.key === "ArrowDown" ? "Home" : ev.key)]?.focus();
      } else if (ev.key === "Enter" && (ev.metaKey || ev.ctrlKey) && keyed.has("mod+enter")) run(keyed.get("mod+enter"));
      else if (ev.key === "Enter" || ev.key === " ") {
        const it = m.items.filter((x) => !x.sep && !x.title)[at];
        if (it) run(it);
      } else if (ev.key === "Escape") close(true);
      else if (ev.key === "Tab") close(false);
      else if (!ev.metaKey && !ev.ctrlKey && !ev.altKey && keyed.has(ev.key.toLowerCase())) run(keyed.get(ev.key.toLowerCase()));
      else return;
      ev.preventDefault();
      ev.stopPropagation();
    });
    openMenu = { el, row, close };
    items[0]?.focus();
    return el;
  }
  var undoHome = () => kitHome();
  var sideUndo = () => {
    const u = undoHome().icorDailyUndo;
    undoHome().icorDailyUndo = null;
    if (u) {
      void u();
      return true;
    }
    return false;
  };
  function sideToast(near, text, undo) {
    const doc = docOf(near);
    doc.querySelectorAll(".ids-toast").forEach((t2) => t2.remove());
    const t = mk3(doc.body, "div", "ik-toast--quiet ids-toast");
    t.setAttribute("role", "status");
    mk3(t, "span", "ids-toast__t", text);
    undoHome().icorDailyUndo = undo ?? null;
    if (undo) {
      const b = mk3(t, "button", "ids-toast__undo");
      b.type = "button";
      b.textContent = "Undo";
      b.addEventListener("click", () => {
        t.remove();
        if (undoHome().icorDailyUndo === undo) undoHome().icorDailyUndo = null;
        void undo();
      });
    }
    winOf(near).setTimeout(() => t.remove(), 6e3);
    return t;
  }
  var WORK_STATES = ["captured", "open", "started", "paused", "done", "logged", "dropped"];
  var RING = ["circle", { cx: "7", cy: "7", r: "5.25", fill: "none", stroke: "currentColor", "stroke-width": "1.5" }];
  var STATUS_SHAPES = {
    captured: [RING, ["circle", { cx: "7", cy: "7", r: "1.6", fill: "currentColor" }]],
    open: [RING],
    started: [["circle", { ...RING[1], opacity: ".35" }], ["path", { d: "M7 1.75A5.25 5.25 0 0 1 11.55 9.63", fill: "none", stroke: "currentColor", "stroke-width": "1.75", "stroke-linecap": "round" }]],
    paused: [["circle", { ...RING[1], "stroke-dasharray": "2.2 2.2" }]],
    done: [RING, ["path", { d: "M4.6 7.2 6.3 8.9 9.5 5.4", fill: "none", stroke: "currentColor", "stroke-width": "1.6", "stroke-linecap": "round", "stroke-linejoin": "round" }]],
    dropped: [RING, ["path", { d: "M3.4 10.6 10.6 3.4", fill: "none", stroke: "currentColor", "stroke-width": "1.5", "stroke-linecap": "round" }]],
    /** Done and reviewed (kit 1.8.0): the same tick, in the quiet text colour (--ik-state-logged). */
    logged: [RING, ["path", { d: "M4.6 7.2 6.3 8.9 9.5 5.4", fill: "none", stroke: "currentColor", "stroke-width": "1.6", "stroke-linecap": "round", "stroke-linejoin": "round" }]]
  };
  var STATUS_LABELS = { captured: "Captured", open: "Planned", started: "Started", paused: "Paused", done: "Done", logged: "Done and reviewed", dropped: "Dropped" };
  function kitStatus(el, state, title) {
    const doc = docOf(el);
    const NS = "http://www.w3.org/2000/svg";
    const s = WORK_STATES.includes(state) ? state : "open";
    const svg = doc.createElementNS(NS, "svg");
    svg.setAttribute("class", `ik-status ik-status--${s}`);
    svg.setAttribute("viewBox", "0 0 14 14");
    svg.setAttribute("width", "14");
    svg.setAttribute("height", "14");
    if (title) {
      svg.setAttribute("role", "img");
      svg.setAttribute("aria-label", title);
    } else svg.setAttribute("aria-hidden", "true");
    for (const [tag, attrs] of STATUS_SHAPES[s]) {
      const e = doc.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
      svg.appendChild(e);
    }
    el.appendChild(svg);
    return svg;
  }
  var kitRow = sideRow;
  var kitGroup = sideGroup;
  var kitNote = sideNote;
  var kitSkeleton = sideSkeleton;
  var kitMenu = sideMenu;
  var kitToast = sideToast;
  var kitUndo = sideUndo;
  function dailyDateOfWith(appIn, vault) {
    const app = appIn;
    return (path) => {
      const f = app.vault.getAbstractFileByPath(path);
      if (!f || !f.basename || f.extension && f.extension !== "md") return null;
      const folder = vault.dailyFolder(app);
      const inFolder = !folder || f.path.startsWith(`${folder}/`);
      const moment = mainWin()?.moment ?? null;
      const format = vault.dailyFormat(app);
      const rel = folder && f.path.startsWith(`${folder}/`) ? f.path.slice(folder.length + 1).replace(/\.md$/, "") : f.basename;
      const byName = inFolder ? isDailyName(format && format.includes("/") ? rel : f.basename, format, moment) : null;
      if (byName) return byName;
      if (vault.typeOf(app, f.path) === "scratchpad") {
        const d = app.metadataCache.getFileCache(f)?.frontmatter?.date;
        if (typeof d === "string" && /^\d{4}-\d{2}-\d{2}/.test(d)) return d.slice(0, 10);
        return isDailyName(f.basename.slice(0, 10), "YYYY-MM-DD", null);
      }
      return null;
    };
  }
  var DAY_PART = CONTEXT_DAY_PART;
  var DAY_ORDER = { focus: 0, journal: 1 };
  function ensureDayPart(version) {
    const reg = contextRegistry(version);
    if (reg.parts.has(DAY_PART)) return;
    reg.part({
      id: DAY_PART,
      owner: "icor-kit",
      label: "Day",
      views: ["markdown"],
      order: 10,
      applies: (ctx) => ctx.isDaily && reg.day.size > 0,
      label2: (ctx) => ctx.date ? `Day · ${ctx.date}` : "Day",
      render: (el, ctx) => {
        const list2 = [...reg.day.values()].sort((a, b) => (DAY_ORDER[a.part] ?? 9) - (DAY_ORDER[b.part] ?? 9) || a.order - b.order);
        const waits = [];
        for (const s of list2) {
          const sec = mk3(el, "div", "ids-section");
          sec.dataset.icorSection = s.id;
          sec.dataset.owner = s.owner;
          sec.dataset.part = s.part;
          sec.dataset.date = ctx.date;
          try {
            const done = s.render(sec, ctx);
            if (done && typeof done.then === "function") waits.push(done.then(() => {
              sec.hidden = !sec.childElementCount;
            }, (e) => {
              console.error(`ICOR kit: the daily section ${s.id} failed to draw`, e);
            }));
            else sec.hidden = !sec.childElementCount;
          } catch (e) {
            console.error(`ICOR kit: the daily section ${s.id} failed to draw`, e);
          }
        }
        if (waits.length) return Promise.all(waits).then(() => {
          if (![...el.children].some((c) => !c.hidden)) sideNote(el, "Nothing for this day yet.");
        });
        if (![...el.children].some((c) => !c.hidden)) sideNote(el, "Nothing for this day yet.");
        return void 0;
      }
    });
  }
  function dailySideWith(plugin, vault) {
    const version = vault.version;
    const owner = plugin.manifest.id;
    const dateOf = dailyDateOfWith(plugin.app, vault);
    const reg = contextRegistry(version);
    const sideCtx = (ctx, el) => {
      const held = /* @__PURE__ */ new Set();
      for (const g of el.querySelectorAll(".ids-group")) if (g.matches(":hover") || g.contains(docOf(g).activeElement)) held.add(g.dataset.groupId ?? "");
      return { date: ctx.date, isToday: ctx.date === todayKey(ctx.now), mode: ctx.mode === "drawer" ? "phone" : "column", now: ctx.now, path: ctx.file?.path ?? "", held };
    };
    const refreshOf = (section) => () => {
      try {
        mainWin()?.dispatchEvent(new CustomEvent("icor-context:refresh", { detail: { part: DAY_PART, section } }));
      } catch (e) {
        kitQuiet(e);
      }
    };
    return {
      dateOf,
      start() {
      },
      section(spec) {
        if (spec.part === "agenda") return { refresh() {
        }, dispose() {
        } };
        reg.day.set(spec.id, { id: spec.id, part: spec.part, order: spec.order, owner, render: (el, ctx) => spec.render(el, sideCtx(ctx, el)) });
        ensureDayPart(version);
        const refresh = refreshOf(spec.id);
        refresh();
        const dispose = () => {
          if (!reg.day.has(spec.id)) return;
          reg.day.delete(spec.id);
          if (!reg.day.size) reg.parts.delete(DAY_PART);
          try {
            mainWin()?.dispatchEvent(new CustomEvent("icor-context:refresh", { detail: { parts: true } }));
          } catch (e) {
            kitQuiet(e);
          }
        };
        plugin.register(dispose);
        return { refresh, dispose };
      }
    };
  }

  // kit/avatar.ts
  var IMAGE_FIELD = "image";
  var AVATAR_EXTENSIONS = ["png", "jpg", "jpeg", "gif", "webp", "avif", "svg", "bmp"];
  var AVATAR_SHAPES = { person: "round", company: "square" };
  var asWritten = (t) => {
    try {
      return decodeURI(t);
    } catch {
      return t;
    }
  };
  function imageLinkOf(value) {
    const v = Array.isArray(value) ? value.find((x) => typeof x === "string" && !!x.trim()) : value;
    if (typeof v !== "string") return null;
    let s = v.trim();
    if (!s) return null;
    const wiki = /^!?\[\[([^\]|#]+)(?:[#|][^\]]*)?\]\]$/.exec(s);
    const md = /^!?\[[^\]]*\]\(<?([^)>]+)>?\)$/.exec(s);
    if (wiki) s = (wiki[1] ?? "").trim();
    else if (md) s = asWritten((md[1] ?? "").trim());
    if (/^[a-z]+:\/\//i.test(s)) return null;
    const ext = /\.([a-z0-9]+)$/i.exec(s)?.[1]?.toLowerCase();
    return ext && AVATAR_EXTENSIONS.includes(ext) ? s : null;
  }
  function avatarShapeIn(schema, type) {
    for (let t = type ?? void 0, depth = 0; t && depth < 10; depth++) {
      const own = AVATAR_SHAPES[t];
      if (own) return own;
      t = schema.types?.[t]?.extends;
    }
    return null;
  }
  function avatarRadius(size) {
    const at = { 16: 4, 20: 5, 24: 6, 28: 7, 40: 10 };
    return at[size] ?? Math.max(3, Math.round(size / 4));
  }
  function avatarFile(app, file) {
    if (!file?.path) return null;
    const a = app;
    const link2 = imageLinkOf(a.metadataCache?.getFileCache?.(file)?.frontmatter?.[IMAGE_FIELD]);
    if (!link2) return null;
    const f = a.metadataCache?.getFirstLinkpathDest?.(link2, file.path) ?? null;
    const ext = (f?.extension ?? /\.([a-z0-9]+)$/i.exec(f?.path ?? "")?.[1] ?? "").toLowerCase();
    return f && AVATAR_EXTENSIONS.includes(ext) ? f : null;
  }
  function avatarSrc(app, file) {
    const f = avatarFile(app, file);
    return f ? app.vault?.getResourcePath?.(f) ?? null : null;
  }

  // kit/nav.ts
  var NAV_VIEW_TYPE = "icor-app-nav";
  var NAV_CHANGED = "icor:nav-changed";
  var STATES = ["working", "needs-you", "stopped"];
  var DOTS = ["filled", "ring", "marker"];
  var SESSION_STATES = ["working", "needs-you", "stopped", "failed"];
  var NAV_KIND = { main: "main", nested: "nested", room: "room" };
  var KINDS = Object.values(NAV_KIND);
  var isObj = (x) => !!x && typeof x === "object";
  var optStr = (x) => x === void 0 || x === null || typeof x === "string";
  var optIn = (x, list2) => x === void 0 || x === null || typeof x === "string" && list2.includes(x);
  var optList = (x, ok) => x === void 0 || x === null || Array.isArray(x) && x.every(ok);
  function navMatchOk(x) {
    return isObj(x) && typeof x.viewType === "string" && !!x.viewType && isObj(x.state) && Object.values(x.state).every((v) => v === null || typeof v === "string");
  }
  function navSessionOk(x) {
    return isObj(x) && typeof x.id === "string" && !!x.id && typeof x.name === "string" && typeof x.open === "function" && typeof x.kind === "string" && KINDS.includes(x.kind) && optIn(x.state, SESSION_STATES) && (x.updatedAt === void 0 || x.updatedAt === null || typeof x.updatedAt === "number" && Number.isFinite(x.updatedAt)) && optList(x.bots, (b) => typeof b === "string") && (x.match === void 0 || x.match === null || navMatchOk(x.match));
  }
  function navChildOk(x) {
    return isObj(x) && typeof x.id === "string" && !!x.id && typeof x.label === "string" && typeof x.open === "function" && optStr(x.face) && optStr(x.faceIcon) && optStr(x.faceSrc) && optStr(x.icon) && optIn(x.state, STATES) && optList(x.sessions, navSessionOk);
  }
  function navItemOk(x) {
    if (!isObj(x) || typeof x.open !== "function") return false;
    if (!optStr(x.meta) || !optStr(x.metaLabel) || !optIn(x.state, STATES) || !optIn(x.dot, DOTS)) return false;
    if (x.children !== void 0 && x.children !== null && (!Array.isArray(x.children) || !x.children.every(navChildOk))) return false;
    if (!optList(x.rooms, navSessionOk)) return false;
    return true;
  }
  function navItemOf(app, pluginId, place) {
    try {
      const plugins = isObj(app) && isObj(app.plugins) ? app.plugins : null;
      const all = plugins && isObj(plugins.plugins) ? plugins.plugins : null;
      const p = all ? all[pluginId] : null;
      const api = isObj(p) && isObj(p.api) ? p.api : null;
      if (!api || typeof api.navItem !== "function") return null;
      const item = api.navItem(place);
      return navItemOk(item) ? item : null;
    } catch {
      return null;
    }
  }
  function navChanged(app, pluginId) {
    try {
      const ws = isObj(app) && isObj(app.workspace) ? app.workspace : null;
      if (ws && typeof ws.trigger === "function") ws.trigger(NAV_CHANGED, pluginId);
    } catch (e) {
      kitQuiet(e);
    }
  }
  function appNavOpen(app) {
    try {
      const ws = isObj(app) && isObj(app.workspace) ? app.workspace : null;
      return !!ws && typeof ws.getLeavesOfType === "function" && ws.getLeavesOfType(NAV_VIEW_TYPE).length > 0;
    } catch {
      return false;
    }
  }
  var NAV_SESSIONS_SHOWN = 5;
  function navSessionsOrdered(list2) {
    const at = (s) => typeof s.updatedAt === "number" && Number.isFinite(s.updatedAt) ? s.updatedAt : -Infinity;
    const src = list2 ?? [];
    return [...src].sort((a, b) => {
      const ma = a.kind === "main" ? 0 : 1, mb = b.kind === "main" ? 0 : 1;
      if (ma !== mb) return ma - mb;
      const d = at(b) - at(a);
      if (d) return d > 0 ? 1 : -1;
      return String(a.name).localeCompare(String(b.name));
    });
  }
  function navSessionsShown(list2, o = {}) {
    const max = typeof o.max === "number" && o.max >= 0 ? o.max : NAV_SESSIONS_SHOWN;
    const keep = new Set((o.keep ?? []).filter((k) => typeof k === "string"));
    const shown3 = [], more = [];
    let others = 0;
    for (const s of navSessionsOrdered(list2)) {
      if (s.kind === "main") {
        shown3.push(s);
        continue;
      }
      if (others < max) {
        shown3.push(s);
        others += 1;
        continue;
      }
      (keep.has(s.id) ? shown3 : more).push(s);
    }
    return { shown: shown3, more };
  }
  function navMarkerSession(item) {
    if (!item) return null;
    for (const c of Array.isArray(item.children) ? item.children : []) {
      for (const s of navSessionsOrdered(c.sessions)) if (s.state === "needs-you") return s.id;
    }
    for (const r of navSessionsOrdered(item.rooms)) if (r.state === "needs-you") return r.id;
    return null;
  }
  function navSessionMatches(s, viewType, state) {
    const m = s && s.match;
    if (!m || m.viewType !== viewType) return false;
    const st = isObj(state) ? state : {};
    for (const [k, v] of Object.entries(m.state)) {
      const have = st[k];
      if (v === null ? have !== void 0 && have !== null && have !== "" : have !== v) return false;
    }
    return true;
  }
  function navSessionOf(item, viewType, state) {
    if (!item || !viewType) return null;
    for (const c of Array.isArray(item.children) ? item.children : []) {
      for (const s of Array.isArray(c.sessions) ? c.sessions : []) if (navSessionMatches(s, viewType, state)) return { child: c.id, session: s.id };
    }
    for (const r of Array.isArray(item.rooms) ? item.rooms : []) if (navSessionMatches(r, viewType, state)) return { child: null, session: r.id };
    return null;
  }
  function navStateOfAll(states) {
    let working = false;
    for (const s of states) {
      if (s === "needs-you") return "needs-you";
      if (s === "working") working = true;
    }
    return working ? "working" : null;
  }

  // kit/fresh.ts
  var SMALL_WORDS = /* @__PURE__ */ new Set([
    "a",
    "an",
    "the",
    "and",
    "or",
    "but",
    "nor",
    "so",
    "to",
    "of",
    "in",
    "on",
    "at",
    "for",
    "with",
    "about",
    "from",
    "by",
    "as",
    "into",
    "onto",
    "over",
    "under",
    "after",
    "before",
    "between",
    "through",
    "without",
    "than",
    "then",
    "if",
    "via",
    "per",
    "vs",
    "my",
    "your",
    "our",
    "his",
    "her",
    "their",
    "its",
    "this",
    "that",
    "these",
    "those",
    "is",
    "are",
    "was",
    "were",
    "be",
    "der",
    "die",
    "das",
    "den",
    "dem",
    "des",
    "ein",
    "eine",
    "einen",
    "einem",
    "einer",
    "und",
    "oder",
    "mit",
    "im",
    "am",
    "zu",
    "zum",
    "zur",
    "von",
    "vom",
    "für",
    "fur",
    "auf",
    "über",
    "uber",
    "nach",
    "vor",
    "bei",
    "aus",
    "mein",
    "meine"
  ]);
  function slugify(title, maxWords = 6, maxLength = 60) {
    const words = String(title ?? "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).filter(Boolean);
    const out = [];
    for (const w of words) {
      if (out.length >= maxWords) break;
      if (!out.length && w.length > maxLength) {
        out.push(w.slice(0, maxLength));
        break;
      }
      if (out.length && out.join("-").length + 1 + w.length > maxLength) break;
      out.push(w);
    }
    while (out.length > 1 && SMALL_WORDS.has(out.at(-1) ?? "")) out.pop();
    return out.join("-");
  }
  function safeName(title) {
    return String(title ?? "").replace(/[[\]#^|\\/:*?"<>]/g, " ").replace(/\s+/g, " ").trim().replace(/^[.\s]+|[.\s]+$/g, "");
  }
  function untitledName(noun, taken) {
    const base = `Untitled ${String(noun || "note").toLowerCase()}`;
    if (!taken(base)) return base;
    for (let n = 2; ; n++) if (!taken(`${base} ${n}`)) return `${base} ${n}`;
  }
  function untitledDated(day, taken) {
    const base = `${day}_untitled`;
    if (!taken(base)) return base;
    for (let n = 2; ; n++) if (!taken(`${base}-${n}`)) return `${base}-${n}`;
  }
  var TEMP_PLAIN = /^Untitled [a-z]+(?: [a-z]+)?(?: \d+)?$/;
  var TEMP_DATED = /^\d{4}-\d{2}-\d{2}_untitled(?:-\d+)?$/;
  var isTemporaryName = (basename) => TEMP_PLAIN.test(basename) || TEMP_DATED.test(basename);
  var nounOfTemporary = (basename) => TEMP_PLAIN.test(basename) ? basename.replace(/^Untitled /, "").replace(/ \d+$/, "") : null;
  var datedName = (day, title) => `${day}_${slugify(title) || "untitled"}`;
  function hashText(text) {
    let h = 2166136261;
    const s = String(text ?? "");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return `${s.length.toString(36)}-${h.toString(36)}`;
  }
  var FRESH_MAX_AGE = 7 * 24 * 3600 * 1e3;
  function freshPrune(list2, now = Date.now()) {
    const out = [];
    for (const e of Array.isArray(list2) ? list2 : []) {
      const x = e;
      if (!x || typeof x.path !== "string" || typeof x.hash !== "string" || typeof x.ctime !== "number" || typeof x.at !== "number") continue;
      if (now - x.at > FRESH_MAX_AGE || out.some((y) => y.path === x.path)) continue;
      out.push(x);
    }
    return out;
  }
  function isUntouched(entry, now) {
    if (!entry || entry.path !== now.path || entry.ctime !== now.ctime) return false;
    const base = now.basename ?? (now.path.split("/").pop() ?? "").replace(/\.[^.]+$/, "");
    return isTemporaryName(base) && hashText(now.text) === entry.hash;
  }
  function takenName(names, name, self) {
    const want = name.trim().toLowerCase();
    if (!want) return null;
    for (const n of names) if (n !== self && n.toLowerCase() === want) return n;
    return null;
  }
  var MOST_USED_FALLBACK = ["journal", "note", "project"];
  function mostUsedTypes(events, allowed, now = Date.now(), n = 3, fallback = MOST_USED_FALLBACK) {
    const count = /* @__PURE__ */ new Map();
    for (const e of Array.isArray(events) ? events : []) {
      const x = e;
      if (!x || typeof x.type !== "string" || typeof x.t !== "number" || now - x.t > 30 * 864e5 || !allowed.includes(x.type)) continue;
      const have = count.get(x.type) ?? { c: 0, last: 0 };
      count.set(x.type, { c: have.c + 1, last: Math.max(have.last, x.t) });
    }
    const out = [...count.entries()].sort((a, b) => b[1].c - a[1].c || b[1].last - a[1].last).map(([t]) => t).slice(0, n);
    for (const t of [...fallback, ...allowed]) {
      if (out.length >= n) break;
      if (allowed.includes(t) && !out.includes(t)) out.push(t);
    }
    return out;
  }
  var madeEventsAfter = (events, type, now = Date.now()) => [...(Array.isArray(events) ? events : []).filter((e) => e && typeof e.type === "string" && now - e.t <= 30 * 864e5), { type, t: now }].slice(-200);
  var NOT_ASKED = /* @__PURE__ */ new Set(["type", "date", "created", "name", "title", "tags"]);
  function quickFieldsOf(spec) {
    const out = [];
    for (const f of [...spec?.required ?? [], ...spec?.quick ?? []]) if (!NOT_ASKED.has(f) && !out.includes(f)) out.push(f);
    return out;
  }
  function closedDefaults(spec) {
    const out = {};
    for (const f of spec?.required ?? []) {
      const v = spec?.values?.[f];
      if (v && v[0] && !NOT_ASKED.has(f)) out[f] = v[0];
    }
    return out;
  }
  var emptyValue = (v) => v === void 0 || v === null || typeof v === "string" && !v.trim() || Array.isArray(v) && !v.filter((x) => x !== null && String(x).trim()).length;
  function optionalNow(spec, field, fm) {
    const when = spec?.optional_when?.[field];
    if (!when) return false;
    return Object.entries(when).some(([k, vals]) => {
      const v = fm[k];
      return vals.includes(typeof v === "string" ? v.trim() : typeof v === "number" || typeof v === "boolean" ? String(v) : "");
    });
  }
  var CONNECT_FIELDS = ["projects", "key_elements", "topics"];
  var MUST_CONNECT = ["note", "document"];
  function nudgeOf(type, spec, fm, started, label = (_f, to) => to) {
    if (!started || !spec) return null;
    if (MUST_CONNECT.includes(type)) {
      const have = CONNECT_FIELDS.filter((f) => spec.links?.[f]);
      if (have.length && have.every((f) => emptyValue(fm[f]))) return { field: have[0] ?? "", text: "Connect it to a project, Key Element or topic" };
    }
    for (const f of spec.required ?? []) {
      if (NOT_ASKED.has(f) || !emptyValue(fm[f]) || optionalNow(spec, f, fm)) continue;
      const link2 = spec.links?.[f];
      if (link2) return { field: f, text: `Which ${label(f, link2.to).toLowerCase()} does it serve?` };
    }
    return null;
  }
  function freshHints(vim, first = "start writing") {
    return vim ? [["↵", first], ["⇥", "properties"]] : [["↵", first], ["⇥", "properties"], ["esc", "discard"]];
  }
  var keyOf = (owner) => `icor-fresh:${owner}`;
  var showsPath = (app, path) => {
    let hit = false;
    app.workspace.iterateAllLeaves((l) => {
      const st = l?.getViewState?.();
      const tab = st?.type === "markdown" || st?.type === "canvas";
      if (l?.view?.file?.path === path || tab && st?.state?.file === path) hit = true;
    });
    return hit;
  };
  var vimOn = (app) => !!app.vault.getConfig?.("vimMode");
  function freshNotes(host, opts) {
    const app = host.app;
    const reg = (ref) => host.registerEvent(ref);
    const key = keyOf(opts.owner);
    const load = () => {
      let raw = null;
      try {
        raw = app.loadLocalStorage?.(key);
      } catch {
        raw = null;
      }
      if (typeof raw === "string") {
        try {
          raw = JSON.parse(raw);
        } catch {
          raw = [];
        }
      }
      return freshPrune(raw);
    };
    const save = (list2) => {
      try {
        app.saveLocalStorage?.(key, list2.length ? list2 : null);
      } catch (e) {
        kitQuiet(e);
      }
    };
    const get = (path) => load().find((e) => e.path === path) ?? null;
    const forget = (path) => {
      const l = load();
      const n = l.filter((e) => e.path !== path);
      if (n.length !== l.length) save(n);
    };
    const seen = /* @__PURE__ */ new Set();
    const madeNow = /* @__PURE__ */ new Set();
    let started = false;
    const mark = (path, patch) => {
      if (patch.shown) seen.add(path);
      save(load().map((e) => e.path === path ? { ...e, ...patch } : e));
    };
    const fileAt2 = (path) => {
      const f = app.vault.getAbstractFileByPath(path);
      return f && f.extension ? f : null;
    };
    const untouched = async (path) => {
      const e = get(path), f = fileAt2(path);
      if (!e || !f) return false;
      const text = await app.vault.read(f);
      return isUntouched(e, { path: f.path, ctime: f.stat.ctime, text, basename: f.basename });
    };
    const trashing = /* @__PURE__ */ new Set();
    const discard = async (path) => {
      if (trashing.has(path)) return false;
      trashing.add(path);
      try {
        if (!await untouched(path)) {
          forget(path);
          return false;
        }
        const f = fileAt2(path);
        forget(path);
        if (!f) return false;
        await app.fileManager.trashFile(f);
        opts.onTrashed?.(path);
        return true;
      } finally {
        trashing.delete(path);
      }
    };
    const sweep = async () => {
      const gone = [];
      for (const e of load()) {
        if (!started && !madeNow.has(e.path)) continue;
        if (showsPath(app, e.path)) {
          if (!e.shown) mark(e.path, { shown: true });
          continue;
        }
        if (!fileAt2(e.path)) {
          forget(e.path);
          continue;
        }
        if (e.shown && await discard(e.path)) gone.push(e.path);
      }
      return gone;
    };
    reg(app.vault.on("modify", (f) => {
      const e = get(f.path);
      if (!e) return;
      void app.vault.read(f).then((text) => {
        if (hashText(text) !== e.hash) forget(f.path);
      });
    }));
    reg(app.vault.on("rename", (f, old) => {
      if (!get(old)) return;
      forget(old);
      void opts.onRenamed?.(f, old);
    }));
    reg(app.vault.on("delete", (f) => forget(f.path)));
    let timer = null;
    const later = () => {
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        timer = null;
        void sweep();
      }, 250);
    };
    reg(app.workspace.on("layout-change", later));
    reg(app.workspace.on("file-open", later));
    host.register(() => {
      if (timer) window.clearTimeout(timer);
    });
    const syncOn = () => {
      try {
        return !!app.internalPlugins?.getPluginById?.("sync")?.enabled;
      } catch {
        return true;
      }
    };
    app.workspace.onLayoutReady(() => {
      window.setTimeout(() => {
        for (const e of load()) if (!e.shown && Date.now() - e.at > 2e3) mark(e.path, { shown: true });
        started = true;
        void sweep();
      }, syncOn() ? 6e4 : 1500);
    });
    const live = /* @__PURE__ */ new Set();
    host.register(() => {
      for (const d of [...live]) d();
    });
    const remember = (file, text) => {
      madeNow.add(file.path);
      const all = load();
      const prev = all.find((e) => e.path === file.path);
      const list2 = all.filter((e) => e.path !== file.path);
      const shown3 = !!prev?.shown || seen.has(file.path) || showsPath(app, file.path);
      list2.push({ path: file.path, ctime: file.stat.ctime, hash: hashText(text), at: prev?.at ?? Date.now(), ...shown3 ? { shown: shown3 } : {} });
      save(list2);
    };
    const open = async (file, o = {}) => {
      const ws = app.workspace;
      const before = ws.getMostRecentLeaf?.() ?? ws.activeLeaf ?? null;
      const prevActive = ws.activeLeaf ?? before;
      const emptyHere = !!before && before.view?.getViewType?.() === "empty";
      const where = o.where ?? "auto";
      const leaf = where === "here" || where === "auto" && emptyHere ? before ?? ws.getLeaf(false) : ws.getLeaf("tab");
      const wasEmpty = leaf === before && emptyHere;
      const prevState = leaf === before && !emptyHere ? leaf.getViewState() : null;
      const newTab = leaf !== before;
      await leaf.openFile(file, { active: true, state: { mode: "source" } });
      ws.setActiveLeaf(leaf, { focus: true });
      mark(file.path, { shown: true });
      const view = leaf.view;
      const root = view?.containerEl;
      if (!root) return leaf;
      const doc = docOf(root);
      const win = doc.defaultView ?? window;
      const vim = vimOn(app);
      root.classList.add("ik-fresh");
      const temp = file.basename;
      const startPath = file.path;
      const titleEl = () => {
        if (o.title && typeof o.title === "object") return root.querySelector(o.title.selector);
        if (o.title === "none") return null;
        const inline = root.querySelector(".inline-title");
        if (inline && inline.offsetParent !== null) return inline;
        return root.querySelector(".view-header-title");
      };
      const focusTitle = () => {
        const title = titleEl();
        if (!title) return;
        title.focus();
        const sel = doc.getSelection();
        if (sel && title.textContent) {
          const r = doc.createRange();
          r.selectNodeContents(title);
          sel.removeAllRanges();
          sel.addRange(r);
        }
      };
      focusTitle();
      for (const ms of [60, 180, 400]) {
        win.setTimeout(() => {
          const a = doc.activeElement;
          if (a && root.contains(a) && a.closest(".cm-content") && nothingTyped()) focusTitle();
        }, ms);
      }
      const sizer = root.querySelector(".cm-sizer") ?? root.querySelector(".view-content");
      let hints = null;
      if (sizer) {
        const box = newEl(doc, "div");
        box.className = "ik-fresh-hints";
        const text = sizer.querySelector(":scope > .cm-contentContainer");
        if (text) text.insertAdjacentElement("afterend", box);
        else sizer.appendChild(box);
        hints = keyHints(box, { hints: freshHints(vim, o.first) });
      }
      let exists = null;
      let existing = null;
      let scoped = null;
      const openExisting = () => {
        if (existing) void ws.getLeaf("tab").openFile(existing);
      };
      let scopeOf = null;
      const unscope = () => {
        if (scoped) {
          scopeOf?.unregister?.(scoped);
          scoped = null;
        }
      };
      const refs = [];
      let over = false;
      const done = () => {
        if (over) return;
        over = true;
        live.delete(done);
        root.classList.remove("ik-fresh");
        hints?.parentElement?.remove();
        hints = null;
        exists?.remove();
        existing = null;
        root.removeEventListener("keydown", onKey, true);
        root.removeEventListener("blur", onBlur, true);
        root.removeEventListener("input", onInput, true);
        for (const r of refs) {
          ws.offref?.(r);
          app.vault.offref?.(r);
        }
        refs.length = 0;
        unscope();
      };
      const nothingTyped = () => {
        const e = get(file.path);
        if (!e || leaf.view?.file?.path !== file.path) return false;
        const t = titleEl();
        if (t && t.textContent !== temp && (t.textContent ?? "").trim() !== "") return false;
        const ed = leaf.view?.editor;
        if (ed && typeof ed.getValue === "function" && hashText(ed.getValue()) !== e.hash) return false;
        return true;
      };
      const taken = (typed) => {
        const name = safeName(typed);
        if (!name || name.toLowerCase() === temp.toLowerCase()) return null;
        const folder = file.parent;
        const siblings = (folder?.children ?? []).filter((c) => c.extension === file.extension && c.path !== file.path);
        const hit = takenName(siblings.map((s) => s.basename), name);
        return hit ? siblings.find((s) => s.basename === hit) ?? null : null;
      };
      const refuse = (t, other, typed) => {
        t.textContent = temp;
        void app.vault.process(file, (md) => {
          const m = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/.exec(md);
          const head = m ? m[0] : "";
          const body = md.slice(head.length);
          return `${head}${typed.trim()}
${body}`;
        });
        exists?.remove();
        exists = newEl(doc, "div");
        exists.className = "ik-fresh-exists";
        const what = o.noun ?? "note";
        exists.textContent = `A ${what} called ${other.basename} exists · `;
        const k = newEl(doc, "span");
        k.className = "ik-key ik-key--quiet";
        k.textContent = "⌘↵";
        exists.appendChild(k);
        exists.appendChild(doc.createTextNode(" open it"));
        t.insertAdjacentElement("afterend", exists);
        existing = other;
        exists.setAttribute("role", "button");
        exists.tabIndex = 0;
        exists.addEventListener("click", openExisting);
        const sc = view?.scope ?? app.scope;
        if (!scoped && sc?.register) {
          scopeOf = sc;
          scoped = sc.register(["Mod"], "Enter", () => {
            if (!existing) return true;
            openExisting();
            return false;
          });
        }
      };
      const onKey = (ev) => {
        const t = titleEl();
        const tgt = ev.target instanceof Element ? ev.target : null;
        const fromTitle = !!t && !!tgt && (tgt === t || t.contains(tgt));
        const fromBody = !!tgt?.closest(".cm-content") && !tgt.closest(".metadata-container") && !!leaf.view?.editor;
        const noCards = !!leaf.view?.editor || !root.querySelector(".canvas-node");
        if (ev.key === "Escape" && o.esc !== false && !vim && (fromTitle || fromBody) && noCards && nothingTyped()) {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          done();
          void (async () => {
            if (wasEmpty || !prevState) {
              if (newTab || wasEmpty) leaf.detach();
            } else await leaf.setViewState(prevState);
            await discard(file.path);
            if (prevActive && prevActive !== leaf && prevActive.parent) ws.setActiveLeaf(prevActive, { focus: true });
          })();
          return;
        }
        if (ev.key === "Enter" && !ev.isComposing && t && ev.target === t && o.guardName !== false) {
          const typed = t.textContent ?? "";
          const other = taken(typed);
          if (other) {
            ev.preventDefault();
            ev.stopImmediatePropagation();
            refuse(t, other, typed);
            const ed = leaf.view?.editor;
            if (ed) {
              ed.focus();
              ed.setCursor({ line: ed.lastLine(), ch: 0 });
            }
          }
        }
      };
      const onBlur = (ev) => {
        const t = titleEl();
        if (!t || ev.target !== t || o.guardName === false) return;
        const typed = t.textContent ?? "";
        const other = taken(typed);
        if (other) {
          ev.stopImmediatePropagation();
          refuse(t, other, typed);
        }
      };
      const onInput = () => {
        if (hints && !nothingTyped()) {
          hints.parentElement?.remove();
          hints = null;
        }
      };
      root.addEventListener("keydown", onKey, true);
      root.addEventListener("blur", onBlur, true);
      root.addEventListener("input", onInput, true);
      refs.push(ws.on("editor-change", (_ed, info2) => {
        if (info2?.file?.path === file.path && hints) {
          hints.parentElement?.remove();
          hints = null;
        }
      }));
      refs.push(ws.on("file-open", (f) => {
        if (ws.activeLeaf === leaf && f?.path !== file.path) done();
      }));
      refs.push(ws.on("layout-change", () => {
        if (!root.isConnected || leaf.view?.file?.path !== file.path) done();
      }));
      refs.push(app.vault.on("rename", (_f, old) => {
        if (old === startPath) {
          exists?.remove();
          done();
        }
      }));
      live.add(done);
      return leaf;
    };
    return { remember, forget, isFresh: (p) => !!get(p), entries: load, open, sweep, discard };
  }

  // kit/update-guard.ts
  var GUARD_KEY = "icorUpdateGuard";
  var GUARD_OWN_KEY = "icorUpdateGuardData";
  var isPlain = (v) => !!v && typeof v === "object" && !Array.isArray(v);
  var BACKUP_ROOT = ".icor-for-life/backups";
  function compareVersions(a, b) {
    const split = (v) => {
      const s = String(v ?? "").trim().replace(/^v/i, "").replace(/\+.*$/, "");
      const dash = s.indexOf("-");
      const main = dash < 0 ? s : s.slice(0, dash), pre = dash < 0 ? "" : s.slice(dash + 1);
      return { nums: main.split(".").map((n) => parseInt(n, 10) || 0), pre: pre ? pre.split(".") : [] };
    };
    const x = split(a), y = split(b);
    for (let i = 0; i < Math.max(x.nums.length, y.nums.length, 3); i++) {
      const d = (x.nums[i] ?? 0) - (y.nums[i] ?? 0);
      if (d) return d < 0 ? -1 : 1;
    }
    if (!x.pre.length && !y.pre.length) return 0;
    if (!x.pre.length) return 1;
    if (!y.pre.length) return -1;
    for (let i = 0; i < Math.max(x.pre.length, y.pre.length); i++) {
      const p = x.pre[i], q = y.pre[i];
      if (p === void 0) return -1;
      if (q === void 0) return 1;
      const pn = /^\d+$/.test(p), qn = /^\d+$/.test(q);
      if (pn && qn) {
        const d = Number(p) - Number(q);
        if (d) return d < 0 ? -1 : 1;
        continue;
      }
      if (pn !== qn) return pn ? -1 : 1;
      if (p !== q) return p < q ? -1 : 1;
    }
    return 0;
  }
  var versionKey = (v) => {
    const s = String(v ?? "").trim().replace(/^v/i, "").replace(/\+.*$/, "");
    const dash = s.indexOf("-");
    const nums = (dash < 0 ? s : s.slice(0, dash)).split(".").map((n) => parseInt(n, 10) || 0);
    while (nums.length < 3) nums.push(0);
    return `${nums.join(".")}${dash < 0 ? "" : s.slice(dash)}`;
  };
  var doneHas = (done, v) => Object.keys(done).some((k) => versionKey(k) === versionKey(v));
  function pendingChanges(changes, last, current, done = {}) {
    return changes.filter((c) => c && typeof c.version === "string" && compareVersions(c.version, last) > 0 && compareVersions(c.version, current) <= 0 && !doneHas(done, c.version)).sort((a, b) => compareVersions(a.version, b.version));
  }
  function ownData(data) {
    if (!isPlain(data) || !Object.prototype.hasOwnProperty.call(data, GUARD_KEY)) return data;
    const { [GUARD_KEY]: _g, ...own } = data;
    void _g;
    const keys = Object.keys(own);
    if (keys.length === 1 && keys[0] === GUARD_OWN_KEY) return own[GUARD_OWN_KEY];
    return keys.length ? own : null;
  }
  function withRecord(own, state) {
    if (isPlain(own) && !(state && Object.prototype.hasOwnProperty.call(own, GUARD_OWN_KEY))) {
      const { [GUARD_KEY]: _g, ...rest } = own;
      void _g;
      return state ? { ...rest, [GUARD_KEY]: state } : rest;
    }
    if (!state) return own;
    if (own === null || own === void 0) return { [GUARD_KEY]: state };
    return { [GUARD_KEY]: state, [GUARD_OWN_KEY]: own };
  }
  function readState(data) {
    const s = data && typeof data === "object" ? data[GUARD_KEY] : null;
    if (!s || typeof s !== "object") return null;
    const o = s;
    const last = o.lastRunVersion;
    if (typeof last !== "string" || !last) return null;
    const done = {};
    if (o.done && typeof o.done === "object") {
      for (const [k, v] of Object.entries(o.done)) if (typeof v === "string") done[k] = v;
    }
    const r = o.running;
    const running = r && typeof r === "object" && typeof r.version === "string" ? { version: r.version, since: typeof r.since === "string" ? r.since : "" } : null;
    const backups = {};
    if (o.backups && typeof o.backups === "object") {
      for (const [k, v] of Object.entries(o.backups)) {
        const b = v;
        const first = b?.first;
        if (b && Array.isArray(b.paths) && b.paths.every((p) => typeof p === "string")) backups[k] = { paths: b.paths.map(String), print: typeof b.print === "string" ? b.print : "", ...typeof first === "string" ? { first } : {} };
      }
    }
    let applied = null;
    const a = o.applied;
    if (a && typeof a === "object" && typeof a.from === "string" && typeof a.to === "string" && Array.isArray(a.changes)) {
      const changes = [];
      for (const c of a.changes) {
        if (!c || typeof c.version !== "string") continue;
        const after = {};
        if (c.after && typeof c.after === "object") for (const [k, v] of Object.entries(c.after)) after[k] = typeof v === "number" ? v : null;
        changes.push({ version: c.version, title: typeof c.title === "string" ? c.title : "", backup: typeof c.backup === "string" ? c.backup : null, after, at: typeof c.at === "string" ? c.at : "" });
      }
      if (changes.length) applied = { from: a.from, to: a.to, changes };
    }
    const u = o.undoing;
    const undoing = u && typeof u === "object" ? { saved: typeof u.saved === "string" ? u.saved : null, since: typeof u.since === "string" ? u.since : "" } : null;
    return { lastRunVersion: last, done, running, backups, applied, undoing };
  }
  function guardDecision(data, current, changes, unreadable = false) {
    const stored = unreadable ? null : readState(data);
    const hadData = unreadable || !!data && typeof data === "object" && Object.keys(data).some((k) => k !== GUARD_KEY);
    if (!stored && !hadData) return { kind: "fresh", last: current, pending: [], state: { lastRunVersion: current, done: {}, running: null, backups: {}, applied: null, undoing: null } };
    const last = stored?.lastRunVersion ?? "0.0.0";
    const done = stored?.done ?? {};
    const keep = { running: stored?.running ?? null, backups: stored?.backups ?? {}, applied: stored?.applied ?? null, undoing: stored?.undoing ?? null };
    const pending = pendingChanges(changes, last, current, done);
    if (pending.length) return { kind: "breaking", last, pending, state: { lastRunVersion: last, done, ...keep } };
    const cmp = compareVersions(current, last);
    return { kind: cmp === 0 && stored ? "same" : cmp < 0 ? "downgrade" : "normal", last, pending: [], state: {
      lastRunVersion: current,
      done,
      running: null,
      backups: {},
      undoing: stored?.undoing ?? null,
      // undo is offered for the update that made the changes, not after a later one
      applied: stored?.applied && compareVersions(stored.applied.to, current) === 0 ? stored.applied : null
    } };
  }
  function ownBackupPath(pluginId, path) {
    const p = safeVaultPath(path, true);
    const dir = `${BACKUP_ROOT}/${String(pluginId).replace(/[^a-z0-9._-]/gi, "-")}/`;
    return p && p.startsWith(dir) && /\.zip$/i.test(p) && !p.slice(dir.length).includes("/") ? p : null;
  }
  var two = (n) => String(n).padStart(2, "0");
  var localDay = (d) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
  function backupPathFor(pluginId, version, day, n = 1) {
    const id = String(pluginId).replace(/[^a-z0-9._-]/gi, "-");
    const v = String(version).replace(/[^a-z0-9._-]/gi, "-");
    return `${BACKUP_ROOT}/${id}/${v}-${localDay(day)}${n > 1 ? `-${n}` : ""}.zip`;
  }
  function safeVaultPath(path, inBackups = false) {
    if (typeof path !== "string") return null;
    const p = path.replace(/\\/g, "/").replace(/\/{2,}/g, "/").replace(/^\.\//, "").replace(/\/$/, "");
    if (!p || p.startsWith("/") || /^[a-z]:/i.test(p) || p.split("/").some((s) => s === ".." || s === "." || s === "")) return null;
    const low = p.toLowerCase();
    if (!inBackups && (low === BACKUP_ROOT || low.startsWith(`${BACKUP_ROOT}/`))) return null;
    return p;
  }
  var CRC = null;
  function crc32(bytes) {
    if (!CRC) {
      CRC = new Uint32Array(256);
      for (let i = 0; i < 256; i++) {
        let c2 = i;
        for (let k = 0; k < 8; k++) c2 = c2 & 1 ? 3988292384 ^ c2 >>> 1 : c2 >>> 1;
        CRC[i] = c2 >>> 0;
      }
    }
    let c = 4294967295;
    for (const b of bytes) c = (CRC[(c ^ b) & 255] ?? 0) ^ c >>> 8;
    return (c ^ 4294967295) >>> 0;
  }
  var utf8 = (s) => new TextEncoder().encode(s);
  function zipStore(files) {
    if (files.length > 65535) throw new Error(`a backup of ${files.length} files is more than one zip holds`);
    const parts = [], central = [];
    let offset = 0;
    for (const f of files) {
      const name = utf8(f.name), data = f.data, crc = crc32(data), d = f.date ?? /* @__PURE__ */ new Date();
      const time = (d.getHours() & 31) << 11 | (d.getMinutes() & 63) << 5 | Math.floor(d.getSeconds() / 2) & 31;
      const date = (Math.max(1980, d.getFullYear()) - 1980 & 127) << 9 | (d.getMonth() + 1 & 15) << 5 | d.getDate() & 31;
      const local = new Uint8Array(30 + name.length), lv = new DataView(local.buffer);
      lv.setUint32(0, 67324752, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 2048, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, time, true);
      lv.setUint16(12, date, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, data.length, true);
      lv.setUint32(22, data.length, true);
      lv.setUint16(26, name.length, true);
      lv.setUint16(28, 0, true);
      local.set(name, 30);
      const cen = new Uint8Array(46 + name.length), cv = new DataView(cen.buffer);
      cv.setUint32(0, 33639248, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 2048, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, time, true);
      cv.setUint16(14, date, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, name.length, true);
      cv.setUint32(42, offset, true);
      cen.set(name, 46);
      parts.push(local, data);
      central.push(cen);
      offset += local.length + data.length;
      if (offset > 4294967295) throw new Error("a backup of more than 4 GiB is more than one zip holds");
    }
    const size = central.reduce((n, c) => n + c.length, 0);
    if (offset + size > 4294967295) throw new Error("a backup of more than 4 GiB is more than one zip holds");
    const end = new Uint8Array(22), ev = new DataView(end.buffer);
    ev.setUint32(0, 101010256, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, size, true);
    ev.setUint32(16, offset, true);
    const out = new Uint8Array(offset + size + 22);
    let at = 0;
    for (const p of [...parts, ...central, end]) {
      out.set(p, at);
      at += p.length;
    }
    return out;
  }
  function unzipStore(zip) {
    const v = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
    let end = -1;
    for (let i = zip.length - 22; i >= Math.max(0, zip.length - 22 - 65535); i--) if (v.getUint32(i, true) === 101010256) {
      end = i;
      break;
    }
    if (end < 0) throw new Error("not a zip");
    const count = v.getUint16(end + 10, true);
    let at = v.getUint32(end + 16, true);
    const out = [];
    const dec = new TextDecoder();
    for (let k = 0; k < count; k++) {
      if (v.getUint32(at, true) !== 33639248) throw new Error("a damaged zip");
      const method = v.getUint16(at + 10, true), crc = v.getUint32(at + 16, true), size = v.getUint32(at + 20, true), raw = v.getUint32(at + 24, true);
      const nl = v.getUint16(at + 28, true), xl = v.getUint16(at + 30, true), cl = v.getUint16(at + 32, true), off = v.getUint32(at + 42, true);
      const name = dec.decode(zip.subarray(at + 46, at + 46 + nl));
      if (method !== 0 || size !== raw) throw new Error(`${name} in the backup is compressed; only the guard's own backups can be put back`);
      if (v.getUint32(off, true) !== 67324752) throw new Error("a damaged zip");
      const start = off + 30 + v.getUint16(off + 26, true) + v.getUint16(off + 28, true);
      const data = zip.slice(start, start + size);
      if (data.length !== size || crc32(data) !== crc) throw new Error(`${name} in the backup is damaged`);
      out.push({ name, data });
      at += 46 + nl + xl + cl;
    }
    return out;
  }
  var releaseNotesUrl = (pluginId, version) => `https://github.com/myICOR/${pluginId}/releases/tag/${version}`;
  function guardHeading(name, change) {
    const t = String(change.title ?? "").trim().replace(/^changes\s+/i, "");
    return `${name} ${change.version} changes ${t || "how it works"}`;
  }
  var GUARDS = /* @__PURE__ */ new Map();
  var bus = () => {
    const w = kitHome();
    const b = w.icorUpdateGuard ??= {};
    b.chain ??= Promise.resolve();
    b.running ??= {};
    return b;
  };
  var sleep = (ms) => new Promise((r) => {
    const w = mainWin();
    if (w) w.setTimeout(r, ms);
    else r();
  });
  var errText = (e) => e instanceof Error ? e.message : String(e);
  var mainDoc = () => {
    const w = mainWin();
    return w?.activeDocument ?? w?.document;
  };
  var UpdateGuardImpl = class {
    constructor(plugin, o) {
      this.plugin = plugin;
      this.o = o;
      const seen = /* @__PURE__ */ new Set();
      for (const c of o.changes ?? []) {
        const k = versionKey(c.version);
        if (seen.has(k)) throw new Error(`ICOR kit update guard: two breaking changes for ${c.version}; one change per version`);
        seen.add(k);
      }
    }
    plugin;
    o;
    kind = null;
    pending = [];
    state = null;
    interrupted = null;
    deferred = false;
    checked = false;
    openNow = false;
    busy = false;
    badgeRef = null;
    /** what the plugin last saved (or loaded), whatever it is (kit 1.12.2: a plain object, nothing, or an array or text):
     *  every write, the plugin's and the guard's, is the whole of it with the guard's record beside it (withRecord),
     *  started in the order they were asked for; so the guard never writes back older settings */
    own = null;
    /** the plugin saved since this start: data.json that could not be read may be written over from then on */
    saved = false;
    saves = 0;
    /** while check() reads what ran last: settles once the record is known (or reading failed) */
    deciding = null;
    raw = null;
    /** the plugin's own loadData, unwrapped: the guard reads its record through it */
    rawLoad = null;
    get name() {
      return this.o.name || this.plugin.manifest.name;
    }
    get version() {
      return String(this.plugin.manifest.version ?? "0.0.0");
    }
    get waiting() {
      return this.pending.length > 0;
    }
    get blocking() {
      return this.pending.some((c) => !c.compatible);
    }
    now() {
      return this.o.now ? this.o.now() : /* @__PURE__ */ new Date();
    }
    /** data.json is written by one writer: one write at a time, and what is asked for while one runs is folded into one
     *  more write, made with what is newest when it starts (the plugin's last settings and the guard's record). So no two
     *  writes overlap, and the last write to finish is always the newest. An idle write starts at once, as before. */
    writing = false;
    again = null;
    /** data.json could not be read: nothing is written over it until the plugin saves settings of its own */
    unreadable = false;
    payload() {
      return withRecord(this.own, this.state);
    }
    write() {
      if (this.writing) {
        if (!this.again) {
          let resolve, reject;
          const promise = new Promise((a, b) => {
            resolve = a;
            reject = b;
          });
          this.again = { promise, resolve, reject };
        }
        return this.again.promise;
      }
      this.writing = true;
      let run;
      try {
        run = Promise.resolve(this.raw(this.payload()));
      } catch (e) {
        run = Promise.reject(e instanceof Error ? e : new Error(String(e)));
      }
      const settle = () => {
        this.writing = false;
        const next = this.again;
        this.again = null;
        if (next) this.write().then(next.resolve, next.reject);
      };
      run.then(settle, settle);
      return run;
    }
    /** The guard's record, written beside what the plugin last saved. */
    persist() {
      if (this.unreadable && !this.saved) return Promise.resolve();
      return this.write();
    }
    /** The plugin's loadData without the guard's record (ownData): the plugin's first-run check never takes the record
     *  for settings of its own. */
    wrapLoad() {
      const p = this.plugin;
      if (this.rawLoad || typeof p.loadData !== "function") return;
      const load = p.loadData.bind(p);
      this.rawLoad = load;
      p.loadData = async () => {
        const saves = this.saves;
        const own = ownData(await load());
        if (this.state && this.saves === saves && !this.writing && !this.again) this.own = own;
        return own;
      };
    }
    wrapSave() {
      const p = this.plugin;
      if (this.raw) return;
      if (typeof p.saveData !== "function") {
        this.raw = async () => {
        };
        return;
      }
      this.raw = p.saveData.bind(p);
      p.saveData = (data) => {
        this.own = ownData(data);
        this.saved = true;
        this.saves++;
        if (!this.state && this.deciding) return this.deciding.then(() => this.write());
        return this.write();
      };
    }
    async check() {
      if (this.checked) return this.kind ?? "same";
      this.checked = true;
      this.wrapSave();
      this.wrapLoad();
      let decided;
      this.deciding = new Promise((r) => {
        decided = r;
      });
      try {
        return await this.decide();
      } finally {
        this.deciding = null;
        decided();
      }
    }
    async decide() {
      let data = null, unreadable = false;
      try {
        data = this.rawLoad ? await this.rawLoad() : null;
      } catch (e) {
        unreadable = true;
        console.warn(`${this.name}: its data could not be read; the update guard assumes it comes from before every change`, e);
      }
      if (!unreadable && !this.saved) this.own = ownData(data);
      this.unreadable = unreadable;
      let d = guardDecision(data, this.version, this.o.changes ?? [], unreadable);
      if (d.kind === "fresh") {
        const since0 = pendingChanges(this.o.changes ?? [], "0.0.0", this.version);
        let older = false;
        for (const c of since0) {
          if (!c.present) continue;
          try {
            if (await c.present(this.plugin.app)) {
              older = true;
              break;
            }
          } catch (e) {
            console.warn(`${this.name}: could not tell whether notes from an older version are there`, e);
          }
        }
        if (older) d = { kind: "breaking", last: "0.0.0", pending: since0, state: { lastRunVersion: "0.0.0", done: {}, running: null, backups: {}, applied: null, undoing: null } };
      }
      this.kind = d.kind;
      this.pending = d.pending;
      this.state = d.state;
      this.interrupted = d.state.running?.version ?? null;
      if (d.state.undoing) console.warn(`${this.name}: an undo stopped partway; the notes as they were before it are in ${d.state.undoing.saved ?? "no backup (none was needed)"}`);
      if (d.kind !== "breaking" && d.kind !== "same" && !unreadable) {
        try {
          await this.persist();
        } catch (e) {
          console.warn(`${this.name}: could not record the version that ran`, e);
        }
      }
      GUARDS.set(this.plugin.manifest.id, this);
      if (typeof this.plugin.register === "function") this.plugin.register(() => {
        if (GUARDS.get(this.plugin.manifest.id) === this) GUARDS.delete(this.plugin.manifest.id);
        this.dropBadges();
        const ws = this.plugin.app.workspace;
        if (this.badgeRef && ws?.offref) ws.offref(this.badgeRef);
      });
      if (typeof this.plugin.addCommand === "function") this.plugin.addCommand({
        id: "review-pending-update",
        name: "Review pending update",
        checkCallback: (checking) => {
          if (!this.waiting && !this.undoable) return false;
          if (!checking) void (this.waiting ? this.open({ user: true }) : this.openUndo());
          return true;
        }
      });
      if (d.kind === "breaking") {
        const ws = this.plugin.app.workspace;
        const go = () => {
          this.drawBadges();
          void this.open();
        };
        if (ws?.onLayoutReady) ws.onLayoutReady(go);
        else go();
        if (ws?.on) this.badgeRef = ws.on("layout-change", () => this.drawBadges());
      }
      return d.kind;
    }
    notNow() {
      this.deferred = true;
      this.drawBadges();
    }
    /** The affected files now (folders opened up to their files): their safe paths and a fingerprint (path, size, time) to
     *  tell whether they changed. A path that would leave the vault fails the whole backup. `existing`: only those there. */
    async affected(c, existing = false) {
      const raw = c.touches ? await c.touches(this.plugin.app) : [];
      const ad = this.plugin.app.vault.adapter;
      const out = /* @__PURE__ */ new Set();
      const add = async (p, depth) => {
        const s = ad.stat ? await ad.stat(p).catch(() => null) : null;
        if (s?.type === "folder") {
          if (!ad.list) throw new Error(`${p} is a folder, and this vault cannot list it`);
          if (depth > 32) throw new Error(`${p} is nested too deep`);
          const l = await ad.list(p);
          for (const f of l.files) {
            const q = safeVaultPath(f);
            if (q) out.add(q);
          }
          for (const f of l.folders) {
            const q = safeVaultPath(f);
            if (q) await add(q, depth + 1);
          }
          return;
        }
        if (existing && !s && !await ad.exists(p)) return;
        out.add(p);
      };
      for (const r of raw ?? []) {
        const p = safeVaultPath(r);
        if (!p) throw new Error(`the update names a path outside the vault (${String(r)}), so nothing is backed up or changed`);
        await add(p, 0);
      }
      const paths = [...out].sort();
      const marks = [];
      for (const p of paths) {
        const s = ad.stat ? await ad.stat(p).catch(() => null) : null;
        marks.push(`${p}\0${s ? `${s.size}:${s.mtime}` : await ad.exists(p) ? "?" : "-"}`);
      }
      return { paths, print: marks.join("\n") };
    }
    /** Makes a version's backup (never over an existing file: the next free name), and checks it was written whole. */
    async backup(c, paths, print) {
      const ad = this.plugin.app.vault.adapter;
      const files = [];
      const missing = [];
      for (const p of paths) {
        if (!await ad.exists(p)) {
          missing.push(p);
          continue;
        }
        const s = ad.stat ? await ad.stat(p).catch(() => null) : null;
        files.push({ name: p, data: new Uint8Array(await ad.readBinary(p)), ...s?.mtime ? { date: new Date(s.mtime) } : {} });
      }
      const now = this.now();
      const about = { plugin: this.plugin.manifest.id, name: this.name, from: this.state?.lastRunVersion ?? null, to: this.version, change: c.version, title: c.title, made: now.toISOString(), files: files.map((f) => f.name), missing };
      let aboutName = "icor-backup.json";
      for (let n2 = 2; files.some((f) => f.name === aboutName); n2++) aboutName = `icor-backup-${n2}.json`;
      files.push({ name: aboutName, data: utf8(`${JSON.stringify(about, null, 2)}
`), date: now });
      const zip = zipStore(files);
      const dir = `${BACKUP_ROOT}/${this.plugin.manifest.id.replace(/[^a-z0-9._-]/gi, "-")}`;
      let at = "";
      for (const part of dir.split("/")) {
        at = at ? `${at}/${part}` : part;
        if (!await ad.exists(at)) await ad.mkdir(at);
      }
      let n = 1, path = backupPathFor(this.plugin.manifest.id, c.version, now, n);
      while (await ad.exists(path)) path = backupPathFor(this.plugin.manifest.id, c.version, now, ++n);
      const buf = zip.byteOffset === 0 && zip.byteLength === zip.buffer.byteLength ? zip.buffer : zip.slice().buffer;
      await ad.writeBinary(path, buf);
      const back = new Uint8Array(await ad.readBinary(path));
      if (back.length !== zip.length || crc32(back) !== crc32(zip)) throw new Error(`the backup ${path} could not be read back as written`);
      const st = this.state;
      st.backups ??= {};
      const was = st.backups[c.version];
      st.backups[c.version] = { paths: [...was?.paths ?? [], path], print, ...was?.first ? { first: was.first } : {} };
      return path;
    }
    /** The backup for each waiting change: the one already made is kept while it is there and its files are as they were;
     *  otherwise a new one (never over the old). One at a time. */
    backingUp = null;
    ensureBackups() {
      const run = (this.backingUp ?? Promise.resolve()).then(async () => {
        const ad = this.plugin.app.vault.adapter;
        let changed = false;
        for (const c of this.pending) {
          const { paths, print } = await this.affected(c);
          if (!paths.length) continue;
          const had = this.state?.backups?.[c.version];
          const last = had?.paths[had.paths.length - 1];
          if (had && last && had.print === print && await ad.exists(last)) continue;
          await this.backup(c, paths, print);
          changed = true;
        }
        if (changed) await this.persist();
      });
      this.backingUp = run.catch(() => void 0);
      return run;
    }
    /** Backs up, then runs the migrations: only the notice's Continue calls this. */
    async #proceed(progress) {
      const id = this.plugin.manifest.id, b = bus();
      if (this.busy || b.running[id]) return { ok: false, error: `${this.name} is already updating (in this window or another copy of it)` };
      this.busy = true;
      b.running[id] = true;
      try {
        progress("Making the backup…");
        await this.ensureBackups();
        if (this.unreadable && !this.saved) {
          const ad = this.plugin.app.vault.adapter, cfg = this.plugin.app.vault.configDir;
          const src = cfg ? `${cfg}/plugins/${id}/data.json` : null;
          if (src && await ad.exists(src)) {
            const bytes = new Uint8Array(await ad.readBinary(src));
            await this.writeZip(`data-unreadable`, zipStore([{ name: "data.json", data: bytes }]));
          }
          this.unreadable = false;
        }
        const from = this.state.lastRunVersion;
        const was = this.state.applied;
        const applied = was && was.from === from && compareVersions(was.to, this.version) === 0 ? [...was.changes] : [];
        for (const c of [...this.pending]) {
          if (this.state && doneHas(this.state.done, c.version)) {
            this.pending = this.pending.filter((x) => x !== c);
            continue;
          }
          if (c.migrate) {
            progress(`Updating for ${c.version}…`);
            const before = this.state.backups?.[c.version];
            if (before && !before.first) before.first = before.paths[before.paths.length - 1];
            this.state.running = { version: c.version, since: this.now().toISOString() };
            await this.persist();
            await c.migrate(this.plugin.app);
            const at = applied.findIndex((x) => versionKey(x.version) === versionKey(c.version));
            const entry = { version: c.version, title: c.title, backup: before?.first ?? null, after: await this.fingerprints(c), at: this.now().toISOString() };
            if (at >= 0) applied[at] = entry;
            else applied.push(entry);
            this.state.applied = { from, to: this.version, changes: [...applied] };
          }
          this.state.done[c.version] = this.now().toISOString();
          this.state.running = null;
          if (this.state.backups) delete this.state.backups[c.version];
          this.pending = this.pending.filter((x) => x !== c);
          await this.persist();
        }
        this.state.lastRunVersion = this.version;
        this.state.running = null;
        await this.persist();
        this.kind = "normal";
        this.interrupted = null;
        this.deferred = false;
        this.dropBadges();
        try {
          this.o.onMigrated?.();
        } catch (e) {
          console.error(e);
        }
        return { ok: true };
      } catch (e) {
        try {
          if (this.state) {
            this.state.running = null;
            await this.persist();
          }
        } catch (e2) {
          kitQuiet(e2);
        }
        return { ok: false, error: errText(e) };
      } finally {
        this.busy = false;
        delete b.running[id];
      }
    }
    /** Each file a change touches as it is now: its CRC-32, or null when there is none. */
    async fingerprints(c) {
      const ad = this.plugin.app.vault.adapter;
      const out = {};
      let paths = [];
      try {
        paths = (await this.affected(c)).paths;
      } catch {
        paths = [];
      }
      for (const p of paths) out[p] = await ad.exists(p) ? crc32(new Uint8Array(await ad.readBinary(p))) : null;
      return out;
    }
    // --- undo: "Undo this update's changes to my notes" ---------------------------------------------------------------
    get undoable() {
      const a = this.state?.applied;
      return a && a.changes.some((c) => c.backup) ? a : null;
    }
    /** What an undo would do: the files to put back (from each backup, newest change first, so the oldest state wins),
     *  those edited since the migration, and those the migration made that the backup cannot have. */
    async undoPlan() {
      const a = this.undoable;
      if (!a) throw new Error("there is nothing to undo");
      const ad = this.plugin.app.vault.adapter;
      const files = /* @__PURE__ */ new Map();
      const edited = /* @__PURE__ */ new Set(), made = /* @__PURE__ */ new Set();
      const checked = /* @__PURE__ */ new Set();
      for (const c of [...a.changes].reverse()) {
        if (!c.backup) continue;
        const zipPath = ownBackupPath(this.plugin.manifest.id, c.backup);
        if (!zipPath) throw new Error(`the backup recorded for ${c.version} is not one of ${this.name}'s own`);
        if (!await ad.exists(zipPath)) throw new Error(`the backup ${zipPath} is no longer there`);
        const entries = unzipStore(new Uint8Array(await ad.readBinary(zipPath)));
        const aboutEntry = entries[entries.length - 1];
        let about = {};
        try {
          about = JSON.parse(new TextDecoder().decode(aboutEntry?.data));
        } catch {
          throw new Error(`the backup ${c.backup} has no list of its notes`);
        }
        const names = new Set(Array.isArray(about.files) ? about.files.filter((x) => typeof x === "string") : []);
        for (const m of Array.isArray(about.missing) ? about.missing : []) if (typeof m === "string" && safeVaultPath(m)) made.add(m);
        for (const e of entries.slice(0, -1)) {
          if (!names.has(e.name)) continue;
          const p = safeVaultPath(e.name);
          if (!p) throw new Error(`the backup names a path outside the vault (${e.name})`);
          files.set(p, e.data);
        }
        for (const p of names) {
          const q = safeVaultPath(p);
          if (!q || checked.has(q)) continue;
          checked.add(q);
          const now = await ad.exists(q) ? crc32(new Uint8Array(await ad.readBinary(q))) : null;
          const after = Object.prototype.hasOwnProperty.call(c.after, q) ? c.after[q] : void 0;
          if (after === void 0 ? now !== null : now !== after) edited.add(q);
        }
      }
      for (const p of files.keys()) made.delete(p);
      for (const p of [...made]) if (!await ad.exists(p)) made.delete(p);
      return { files, edited: [...edited].filter((p) => files.has(p)).sort(), made: [...made].sort() };
    }
    /** Writes one note: through Obsidian's Vault API when it indexes the path (open notes and the cache follow), else
     *  through the adapter (folders made as needed). */
    async putFile(p, data) {
      const app = this.plugin.app, v = app.vault, ad = v.adapter;
      const buf = data.slice().buffer;
      const f = v.getAbstractFileByPath?.(p);
      if (f && typeof f.extension === "string" && v.modifyBinary) await v.modifyBinary(f, buf);
      else {
        const parts = p.split("/");
        let at = "";
        for (const part of parts.slice(0, -1)) {
          at = at ? `${at}/${part}` : part;
          if (!await ad.exists(at)) await ad.mkdir(at);
        }
        if (!f && !await ad.exists(p) && v.createBinary && !p.split("/").some((x) => x.startsWith("."))) await v.createBinary(p, buf);
        else await ad.writeBinary(p, buf);
      }
      if (crc32(new Uint8Array(await ad.readBinary(p))) !== crc32(data)) throw new Error(`${p} could not be put back as it was`);
    }
    /** Puts the notes back as they were before the update (`skip`: leave these as they are), after a backup of them as
     *  they are now; then the migrations count as not applied and the plugin works the old way until Continue again.
     *  `seen`: the edited notes the person was shown; a note edited since (Sync, another window) stops it, to be shown.
     *  A write that fails takes back the notes already put back; a stop (a crash) is on record (`undoing`). */
    async #undo(skip, seen, progress) {
      const id = this.plugin.manifest.id, b = bus();
      if (this.busy || b.running[id]) return { ok: false, error: `${this.name} is already updating` };
      this.busy = true;
      b.running[id] = true;
      const written = [];
      let saved = null;
      try {
        const a = this.undoable;
        const plan = await this.undoPlan();
        const unseen = plan.edited.filter((p) => !seen.has(p) && !skip.has(p));
        if (unseen.length) return { ok: false, edited: plan.edited, error: `${unseen.length === 1 ? "a note was" : "notes were"} edited while this was open` };
        const ad = this.plugin.app.vault.adapter;
        const put = [...plan.files.entries()].filter(([p]) => !skip.has(p));
        if (!put.length) return { ok: false, error: "every note it would put back is skipped, so the update stays as it is" };
        progress("Making a backup of the notes as they are now…");
        const now = /* @__PURE__ */ new Map();
        for (const [p] of put) now.set(p, await ad.exists(p) ? new Uint8Array(await ad.readBinary(p)) : null);
        const nowFiles = [...now.entries()].filter((e) => !!e[1]).map(([name, data]) => ({ name, data }));
        if (nowFiles.length) {
          nowFiles.push({ name: "icor-backup.json", data: utf8(`${JSON.stringify({ plugin: id, name: this.name, undo: a.to, made: this.now().toISOString(), files: nowFiles.map((f) => f.name) }, null, 2)}
`) });
          saved = await this.writeZip(`undo-${a.to}`, zipStore(nowFiles));
        }
        this.state.undoing = { saved, since: this.now().toISOString() };
        await this.persist();
        progress("Putting the notes back…");
        for (const [p, data] of put) {
          written.push({ p, before: now.get(p) ?? null });
          await this.putFile(p, data);
        }
        const st = this.state;
        for (const c of a.changes) for (const k of Object.keys(st.done)) if (versionKey(k) === versionKey(c.version)) delete st.done[k];
        st.lastRunVersion = a.from;
        st.applied = null;
        st.undoing = null;
        await this.persist();
        this.pending = pendingChanges(this.o.changes ?? [], a.from, this.version, st.done);
        this.kind = this.pending.length ? "breaking" : this.kind;
        this.deferred = true;
        this.drawBadges();
        try {
          this.o.onUndone?.();
        } catch (e) {
          console.error(e);
        }
        return { ok: true, restored: put.length, saved };
      } catch (e) {
        const left = [];
        for (const w of written.reverse()) {
          try {
            if (w.before) await this.putFile(w.p, w.before);
            else if (this.plugin.app.vault.adapter.remove) await this.plugin.app.vault.adapter.remove(w.p);
            else left.push(w.p);
          } catch {
            left.push(w.p);
          }
        }
        try {
          if (this.state) {
            this.state.undoing = left.length ? this.state.undoing : null;
            await this.persist();
          }
        } catch (e2) {
          kitQuiet(e2);
        }
        return { ok: false, error: errText(e), saved, ...left.length ? { partly: left } : {} };
      } finally {
        this.busy = false;
        delete b.running[id];
      }
    }
    /** Writes a zip in the plugin's backups folder under `<stem>-<date>[-n].zip` (never over a file) and checks it. */
    async writeZip(stem, zip) {
      const ad = this.plugin.app.vault.adapter;
      const dir = `${BACKUP_ROOT}/${this.plugin.manifest.id.replace(/[^a-z0-9._-]/gi, "-")}`;
      let at = "";
      for (const part of dir.split("/")) {
        at = at ? `${at}/${part}` : part;
        if (!await ad.exists(at)) await ad.mkdir(at);
      }
      let n = 1, path = backupPathFor(this.plugin.manifest.id, stem, this.now(), n);
      while (await ad.exists(path)) path = backupPathFor(this.plugin.manifest.id, stem, this.now(), ++n);
      await ad.writeBinary(path, zip.slice().buffer);
      const back = new Uint8Array(await ad.readBinary(path));
      if (back.length !== zip.length || crc32(back) !== crc32(zip)) throw new Error(`the backup ${path} could not be read back as written`);
      return path;
    }
    /** "Undo this update's changes to my notes": one confirmation, in plain words. */
    async openUndo() {
      const a = this.undoable;
      if (!a || this.openNow) return;
      const Modal = kitObsidian()?.Modal;
      if (!Modal) return;
      this.openNow = true;
      this.plugin.app.setting?.close?.();
      await new Promise((done) => {
        const m = new Modal(this.plugin.app);
        const el = m.contentEl, doc = docOf(el);
        const mk4 = (parent, tag, cls, text) => {
          const e = newEl(doc, tag);
          if (cls) e.className = cls;
          if (text !== void 0) e.textContent = text;
          parent.appendChild(e);
          return e;
        };
        m.modalEl.classList.add("ik-guard", "ik-guard--undo");
        m.modalEl.setAttribute("role", "alertdialog");
        m.modalEl.setAttribute("aria-modal", "true");
        const tid = `ik-guard-u-${this.plugin.manifest.id}`;
        m.titleEl.textContent = `Undo ${this.name} ${a.to}'s changes to your notes?`;
        m.titleEl.id = tid;
        m.modalEl.setAttribute("aria-labelledby", tid);
        const body = mk4(el, "div", "ik-guard__body");
        const lede = mk4(body, "p", "ik-guard__line", "Looking at the backup…");
        const status = mk4(body, "p", "ik-guard__status");
        status.setAttribute("role", "status");
        status.setAttribute("aria-live", "polite");
        status.tabIndex = -1;
        const foot = mk4(el, "div", "ik-guard__foot");
        const actions = mk4(foot, "div", "ik-guard__actions");
        const keep = mk4(actions, "button", "ik-btn ik-btn--ghost ik-btn--sm", "Keep the changes");
        keep.type = "button";
        const skipBtn = mk4(actions, "button", "ik-btn ik-btn--ghost ik-btn--sm", "Skip the edited notes");
        skipBtn.type = "button";
        skipBtn.hidden = true;
        const go = mk4(actions, "button", "ik-btn ik-btn--marker ik-btn--sm", "Undo the changes");
        go.type = "button";
        go.disabled = true;
        let isOpen = true;
        const close = m.close.bind(m);
        m.close = () => {
          if (!this.busy && isOpen) close();
        };
        m.onClose = () => {
          isOpen = false;
          this.openNow = false;
          el.empty?.();
          done();
        };
        keep.addEventListener("click", () => m.close());
        let edited = [];
        const editedBox = mk4(body, "div", "ik-guard__edited");
        const showEdited = (list2) => {
          edited = list2;
          editedBox.textContent = "";
          skipBtn.hidden = !list2.length;
          if (!list2.length) return;
          mk4(editedBox, "p", "ik-guard__line", `${list2.length === 1 ? "This note was" : "These notes were"} edited after the update; undoing puts back the version from before it:`);
          const ul = mk4(editedBox, "ul", "ik-guard__list");
          for (const p of list2) mk4(ul, "li", "", p);
        };
        const run = (skip) => {
          go.disabled = true;
          keep.disabled = true;
          skipBtn.disabled = true;
          status.focus();
          void this.#undo(skip, new Set(edited), (t) => {
            status.textContent = t;
          }).then((r) => {
            if (r.ok) {
              const next = this.o.onUndone ? `${this.name} works the old way until you choose Continue again.` : `Restart Obsidian so ${this.name} works the old way again; it asks about the update at the next start.`;
              status.textContent = `${r.restored ?? 0} note${r.restored === 1 ? "" : "s"} put back. ${next}${r.saved ? ` The notes as they were just now are in ${r.saved}.` : ""}`;
              keep.textContent = "Close";
              keep.disabled = false;
              go.hidden = true;
              skipBtn.hidden = true;
              keep.focus();
              return;
            }
            if (r.edited) showEdited(r.edited);
            status.textContent = r.partly ? `The undo stopped: ${r.error ?? "unknown error"}. These notes may not be right: ${r.partly.join(", ")}.${r.saved ? ` Their copy from just before the undo is in ${r.saved}.` : ""} Undo again to finish it.` : r.edited ? `Nothing was undone: ${r.error ?? ""}. Look at the list again, then choose.` : `Nothing was undone: ${r.error ?? "unknown error"}.`;
            keep.disabled = false;
            go.disabled = false;
            skipBtn.disabled = false;
            keep.focus();
          });
        };
        go.addEventListener("click", () => {
          if (!go.disabled) run(/* @__PURE__ */ new Set());
        });
        skipBtn.addEventListener("click", () => {
          if (!skipBtn.disabled) run(new Set(edited));
        });
        void this.undoPlan().then((plan) => {
          const n = plan.files.size;
          lede.textContent = `This puts back ${n} note${n === 1 ? "" : "s"} as ${n === 1 ? "it was" : "they were"} before the update, from its backup. ${this.name} then works the old way until you choose Continue again. Your notes as they are now are backed up first.`;
          showEdited(plan.edited);
          if (plan.made.length) {
            mk4(body, "p", "ik-guard__line", `The update also made ${plan.made.length === 1 ? "this note; it stays" : "these notes; they stay"} as ${plan.made.length === 1 ? "it is" : "they are"}:`);
            const ul = mk4(body, "ul", "ik-guard__list");
            for (const p of plan.made) mk4(ul, "li", "", p);
          }
          body.appendChild(status);
          go.disabled = false;
        }, (e) => {
          lede.textContent = `This update cannot be undone here: ${errText(e)}.`;
        });
        m.open();
        keep.focus();
      });
    }
    // --- the badge in the plugin's views' headers -------------------------------------------------------------------
    drawBadges() {
      const ws = this.plugin.app.workspace;
      for (const type of this.o.views ?? []) {
        for (const leaf of ws?.getLeavesOfType?.(type) ?? []) {
          const root = leaf.view?.containerEl;
          const actions = root?.querySelector?.(".view-header .view-actions");
          if (!actions) continue;
          const had = actions.querySelector(".ik-guard-badge");
          if (!this.waiting) {
            had?.remove();
            continue;
          }
          if (had) continue;
          const b = newEl(actions, "button");
          b.type = "button";
          b.className = "ik-guard-badge";
          b.textContent = "Update waiting: review";
          b.addEventListener("click", () => {
            void this.open({ user: true });
          });
          actions.insertBefore(b, actions.firstChild);
        }
      }
    }
    dropBadges() {
      const ws = this.plugin.app.workspace;
      for (const type of this.o.views ?? []) for (const leaf of ws?.getLeavesOfType?.(type) ?? []) leaf.view?.containerEl?.querySelector?.(".ik-guard-badge")?.remove();
    }
    /** The quiet line under the settings page's header. */
    settingsLine(page) {
      const u = this.state?.undoing;
      if (u) {
        const stop = banner(page, { text: `An undo of ${this.name}'s update stopped partway, so some notes may be back and others not.${u.saved ? ` Your notes as they were before it are in ${u.saved}.` : ""} Undo again to finish it.`, icon: "alert-triangle" });
        stop.classList.add("ik-set-banner--quiet", "ik-guard-line");
      }
      if (!this.waiting) {
        const a = this.undoable;
        if (!a) return;
        const latest2 = a.changes.at(-1);
        if (!latest2) return;
        const undo = banner(page, { text: `${guardHeading(this.name, latest2)}. If it does not suit you, you can put your notes back as they were.`, icon: "history", action: { label: "Undo this update's changes to my notes", run: () => this.openUndo() } });
        undo.classList.add("ik-set-banner--quiet", "ik-guard-line", "ik-guard-line--undo");
        return;
      }
      const latest = this.pending.at(-1);
      if (!latest) return;
      const line = banner(page, { text: `Update waiting: ${guardHeading(this.name, latest)}. It works as before until you review it.`, icon: "info", action: { label: "Review", run: () => this.open({ user: true }) } });
      line.classList.add("ik-set-banner--quiet", "ik-guard-line");
    }
    // --- the notice --------------------------------------------------------------------------------------------------
    /** the automatic notice is queued behind another dialog (not shown yet) */
    queued = false;
    async open(o = {}) {
      if (!this.waiting || this.openNow) return;
      if (o.user) {
        this.openNow = true;
        try {
          this.plugin.app.setting?.close?.();
          const doc = mainDoc();
          for (let i = 0; doc?.body?.querySelector?.(".modal-container") && i < 10; i++) await sleep(100);
          await this.show(true);
        } catch (e) {
          console.error(e);
          this.openNow = false;
        }
        return;
      }
      if (this.queued) return;
      this.queued = true;
      const b = bus();
      const run = b.chain.then(() => this.show(false)).catch((e) => {
        console.error(e);
        this.openNow = false;
      }).finally(() => {
        this.queued = false;
      });
      b.chain = run;
      await run;
    }
    async show(now) {
      try {
        const doc = mainDoc();
        if (!now) {
          let i = 0;
          for (; doc?.body?.querySelector?.(".modal-container") && i < 300; i++) await sleep(2e3);
          if (i >= 300) return;
          if (this.openNow) return;
          this.openNow = true;
        }
        const latest = this.pending.at(-1);
        if (!latest) {
          this.openNow = false;
          return;
        }
        const Modal = kitObsidian()?.Modal;
        if (!Modal) {
          console.warn(`${this.name}: an update waits for your OK (review it in the settings)`);
          this.openNow = false;
          return;
        }
        await new Promise((done) => {
          const m = new Modal(this.plugin.app);
          const first = this.drawNotice(m, latest, done);
          m.open();
          first.focus();
        });
      } catch (e) {
        this.openNow = false;
        throw e;
      }
    }
    drawNotice(m, latest, done) {
      const el = m.contentEl, doc = docOf(el);
      const mk4 = (parent, tag, cls, text) => {
        const e = newEl(doc, tag);
        if (cls) e.className = cls;
        if (text !== void 0) e.textContent = text;
        parent.appendChild(e);
        return e;
      };
      m.modalEl.classList.add("ik-guard");
      m.modalEl.setAttribute("role", "alertdialog");
      m.modalEl.setAttribute("aria-modal", "true");
      const tid = `ik-guard-t-${this.plugin.manifest.id}`;
      m.titleEl.textContent = guardHeading(this.name, latest);
      m.titleEl.id = tid;
      m.modalEl.setAttribute("aria-labelledby", tid);
      el.empty?.();
      const body = mk4(el, "div", "ik-guard__body");
      body.id = `${tid}-d`;
      m.modalEl.setAttribute("aria-describedby", body.id);
      if (this.interrupted) mk4(body, "p", "ik-guard__line ik-guard__stopped", `The last update of ${this.name} (${this.interrupted}) stopped partway. Continue runs it again from the start; the notes as they were before it are in the first backup below.`);
      for (const c of this.pending) {
        if (this.pending.length > 1) mk4(body, "div", "ik-guard__version", guardHeading(this.name, c));
        const ul = mk4(body, "ul", "ik-guard__list");
        for (const line of c.changes) mk4(ul, "li", "", line);
      }
      mk4(body, "p", "ik-guard__meanwhile", this.blocking ? `Until you continue, ${this.name} leaves these notes as they are, and what needs the new way waits.` : `Until you continue, ${this.name} keeps working the old way.`);
      const backupEl = mk4(body, "p", "ik-guard__backup", "Making a backup of the affected notes…");
      backupEl.setAttribute("role", "status");
      backupEl.setAttribute("aria-live", "polite");
      const status = mk4(body, "p", "ik-guard__status");
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      status.tabIndex = -1;
      const foot = mk4(el, "div", "ik-guard__foot");
      const notes = mk4(foot, "a", "ik-guard__whatsnew", "What's new");
      notes.href = (this.o.releaseNotes ?? ((v) => releaseNotesUrl(this.plugin.manifest.id, v)))(latest.version);
      notes.target = "_blank";
      notes.rel = "noopener";
      const actions = mk4(foot, "div", "ik-guard__actions");
      const later = mk4(actions, "button", "ik-btn ik-btn--ghost ik-btn--sm", "Not now");
      later.type = "button";
      const go = mk4(actions, "button", "ik-btn ik-btn--marker ik-btn--sm", "Continue");
      go.type = "button";
      go.disabled = true;
      let isOpen = true;
      const close = m.close.bind(m);
      m.close = () => {
        if (!this.busy && isOpen) close();
      };
      const closeButton = m.modalEl.querySelector(".modal-close-button");
      m.onClose = () => {
        isOpen = false;
        this.openNow = false;
        if (this.waiting) this.notNow();
        el.empty?.();
        done();
      };
      later.addEventListener("click", () => m.close());
      const showBackups = () => {
        backupEl.textContent = "";
        const all = this.pending.map((c) => this.state?.backups?.[c.version]?.paths ?? []).filter((p) => p.length);
        if (!all.length) {
          backupEl.textContent = "This update changes no notes, so no backup was needed.";
          return;
        }
        mk4(backupEl, "span", "", "A backup of the affected notes was made in ");
        all.forEach((paths, i) => {
          if (i) mk4(backupEl, "span", "", " and ");
          mk4(backupEl, "code", "", paths[0] ?? "");
        });
        mk4(backupEl, "span", "", ".");
        const later2 = all.map((p) => p.slice(1)).flat();
        if (later2.length) {
          mk4(backupEl, "span", "", " Later copies: ");
          later2.forEach((p, i) => {
            if (i) mk4(backupEl, "span", "", ", ");
            mk4(backupEl, "code", "", p);
          });
          mk4(backupEl, "span", "", ".");
        }
      };
      if (this.pending.some((c) => this.state?.backups?.[c.version]?.paths.length)) showBackups();
      go.addEventListener("click", () => {
        if (go.disabled) return;
        go.disabled = true;
        later.disabled = true;
        if (closeButton) closeButton.hidden = true;
        status.focus();
        void this.#proceed((t) => {
          status.textContent = t;
        }).then((r) => {
          if (closeButton) closeButton.hidden = false;
          showBackups();
          if (r.ok) {
            status.textContent = `${this.name} ${this.version} is ready.`;
            mainWin()?.setTimeout(() => {
              if (isOpen) m.close();
            }, 900);
          } else {
            status.textContent = `The update stopped: ${r.error ?? "unknown error"}. Your notes from before are in the backup.`;
            go.textContent = "Try again";
            go.disabled = false;
            later.disabled = false;
            go.focus();
          }
        });
      });
      void this.ensureBackups().then(() => {
        showBackups();
        go.disabled = false;
      }, (e) => {
        backupEl.textContent = `The backup could not be made (${errText(e)}), so nothing will change. It asks again at the next start.`;
        backupEl.classList.add("is-bad");
      });
      return later;
    }
  };
  function updateGuard(plugin, options) {
    return new UpdateGuardImpl(plugin, options);
  }
  registerHeaderHook((page, pluginId) => {
    GUARDS.get(pluginId)?.settingsLine(page);
  });

  // kit/index.ts
  var kitVersion = "1.15.0";
  var SCHEMA_PATH = "_System/schema.json";
  var DAILY_TYPE = "scratchpad";
  var LEGACY_FOLDERS = {
    "00 Inbox": ["01 Inbox"],
    "01 Daily Notes": ["00 Daily Notes", "00 Daily Scratchpad"],
    "02 Journal": ["03 Journal"],
    "03 My Life": ["02 My Life"]
  };
  var DEFAULT_PALETTE = {
    input: "#5271FC",
    control: "#52F49A",
    output: "#FD63FF",
    refine: "#F8A73E",
    teams: "#8863F3"
  };
  var HEX = /^#[0-9a-f]{3,8}$/i;
  var clean = (p) => typeof p === "string" ? p.trim().replace(/^\/+|\/+$/g, "") : "";
  var isObject = (v) => !!v && typeof v === "object" && !Array.isArray(v);
  function defaultSchema() {
    return JSON.parse(JSON.stringify(DEFAULT_SCHEMA));
  }
  function parseSchema(text) {
    if (!text) return null;
    try {
      const s = JSON.parse(text);
      return isObject(s) && isObject(s.types) ? s : null;
    } catch {
      return null;
    }
  }
  function folderIn(schema, type) {
    return clean(schema.types?.[type]?.folder ?? null) || null;
  }
  function folderVariants(path) {
    const p = clean(path);
    const [top = "", ...rest] = p.split("/");
    for (const [now, before] of Object.entries(LEGACY_FOLDERS)) {
      const names = [now, ...before];
      if (!names.includes(top)) continue;
      const tail = rest.length ? `/${rest.join("/")}` : "";
      return [p, ...names.filter((n) => n !== top).map((n) => n + tail)];
    }
    return [p];
  }
  function stageIn(schema, path) {
    if (!clean(path)) return null;
    for (const v of folderVariants(path)) {
      for (const [key, st] of Object.entries(schema.stages ?? {})) {
        if ((st?.folders ?? []).some((f) => {
          const c = clean(f);
          return !!c && (v === c || v.startsWith(`${c}/`));
        })) return key;
      }
    }
    return null;
  }
  function paletteIn(schema) {
    const out = {};
    for (const [k, st] of Object.entries(schema.stages ?? {})) if (typeof st?.color === "string" && HEX.test(st.color)) out[k] = st.color;
    for (const [k, hex] of Object.entries(schema.palette ?? {})) if (typeof hex === "string" && HEX.test(hex)) out[k] = hex;
    return out;
  }
  var colour = (key, hex) => ({ key, hex, textVar: key ? `var(--ik-place-${key}, ${hex})` : hex });
  function typeColorIn(schema, type, lights = DEFAULT_PALETTE) {
    const own = paletteIn(schema);
    const pal = { ...lights, ...own };
    for (let t = type, depth = 0; t && depth < 10; depth++) {
      const spec = schema.types?.[t];
      if (!spec) return null;
      const c = typeof spec.color === "string" ? spec.color.trim() : "";
      if (c && !HEX.test(c) && pal[c]) return colour(c, pal[c]);
      if (c && HEX.test(c)) {
        const h = c.toLowerCase();
        const key = Object.keys(own).find((k) => own[k]?.toLowerCase() === h) ?? Object.keys(lights).find((k) => lights[k]?.toLowerCase() === h) ?? null;
        return colour(key, c);
      }
      if (spec.extends && schema.types[spec.extends]) {
        t = spec.extends;
        continue;
      }
      const st = stageIn(schema, spec.folder ?? null);
      return st && pal[st] ? colour(st, pal[st]) : null;
    }
    return null;
  }
  function dailyFolderIn(o) {
    const lead = [o.core, o.schema].map(clean).filter(Boolean);
    const also = clean(o.also);
    const home2 = folderIn(DEFAULT_SCHEMA, DAILY_TYPE) ?? "";
    const chain = [...lead, ...also ? [also] : [], ...folderVariants(home2)];
    for (const c of chain) if (c && o.exists(c)) return c;
    return lead[0] ?? (also || home2);
  }
  function isTemplatePath(path, templatesFolder) {
    const p = clean(path), t = clean(templatesFolder);
    return p.startsWith("_System/") || !!t && p.startsWith(`${t}/`);
  }
  var loose = (app) => app;
  var cache = /* @__PURE__ */ new WeakMap();
  function entryOf(app, path) {
    let byPath = cache.get(app);
    if (!byPath) {
      byPath = /* @__PURE__ */ new Map();
      cache.set(app, byPath);
    }
    let e = byPath.get(path);
    if (!e) {
      e = { schema: defaultSchema(), from: "built in", stamp: null, loading: null, listeners: /* @__PURE__ */ new Set() };
      byPath.set(path, e);
    }
    return e;
  }
  var fileAt = (app, path) => loose(app).vault?.getAbstractFileByPath?.(path) ?? null;
  var stampOf = (app, path) => {
    const f = fileAt(app, path);
    return f ? `${f.stat?.mtime ?? 0}:${f.stat?.size ?? 0}` : "none";
  };
  async function readSchema(app, path) {
    const adapter = loose(app).vault?.adapter;
    try {
      if (adapter?.exists && adapter.read && await adapter.exists(path)) {
        const s = parseSchema(await adapter.read(path));
        if (s) return { schema: s, from: path };
        console.warn(`ICOR kit: ${path} is not a schema; the built-in one is used`);
      }
    } catch (e) {
      console.warn(`ICOR kit: ${path} could not be read; the built-in one is used`, e);
    }
    return { schema: defaultSchema(), from: "built in" };
  }
  function loadSchema(app, path = SCHEMA_PATH, force = false) {
    const e = entryOf(app, path);
    if (e.loading) return force ? e.loading.then(() => loadSchema(app, path, true)) : e.loading;
    const stamp = stampOf(app, path);
    if (!force && e.stamp === stamp) return Promise.resolve(e.schema);
    e.loading = readSchema(app, path).then(({ schema, from }) => {
      e.schema = schema;
      e.from = from;
      e.stamp = stamp;
      e.loading = null;
      for (const cb of e.listeners) {
        try {
          cb(schema);
        } catch (err) {
          console.error("ICOR kit: a schema listener failed", err);
        }
      }
      return schema;
    });
    return e.loading;
  }
  function schemaOf(app, path = SCHEMA_PATH) {
    const e = entryOf(app, path);
    if (!e.loading && e.stamp !== stampOf(app, path)) void loadSchema(app, path);
    return e.schema;
  }
  function schemaSource(app, path = SCHEMA_PATH) {
    return entryOf(app, path).from;
  }
  function onSchemaChange(app, cb, path = SCHEMA_PATH) {
    const e = entryOf(app, path);
    e.listeners.add(cb);
    return () => {
      e.listeners.delete(cb);
    };
  }
  function watchSchema(app, owner, path = SCHEMA_PATH) {
    const vault = loose(app).vault;
    if (!vault?.on) return;
    const hit = (f, old) => {
      if (f?.path === path || old === path) void loadSchema(app, path, true);
    };
    for (const name of ["modify", "create", "delete", "rename"]) owner.registerEvent(vault.on(name, hit));
  }
  var coreOption = (app, plugin, key) => {
    const v = loose(app).internalPlugins?.getPluginById?.(plugin)?.instance?.options?.[key];
    return typeof v === "string" && v.trim() ? v.trim() : null;
  };
  function coreDailyFolder(app) {
    return coreOption(app, "daily-notes", "folder");
  }
  function coreDailyFormat(app) {
    return coreOption(app, "daily-notes", "format");
  }
  function dailySide(plugin) {
    return dailySideWith(plugin, { version: kitVersion, dailyFolder: (app) => dailyFolder(app), typeOf: (app, path) => typeOf(app, path), dailyFormat: coreDailyFormat });
  }
  function contextHost(plugin) {
    const dateOf = dailyDateOfWith(plugin.app, { dailyFolder: (app) => dailyFolder(app), typeOf: (app, path) => typeOf(app, path), dailyFormat: coreDailyFormat });
    contextHostWith(plugin, { version: kitVersion, dateOf, todayKey: (now) => {
      const d = now ?? /* @__PURE__ */ new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    } });
  }
  function contextPart(plugin, spec) {
    return contextPartWith(plugin, kitVersion, spec);
  }
  function nameSleepingTabs(app, names, later = true) {
    const ws = app.workspace;
    if (!ws || typeof ws.getLeavesOfType !== "function") return 0;
    let n = 0;
    for (const [type, name] of Object.entries(names)) {
      for (const leaf of ws.getLeavesOfType(type)) {
        const v = leaf?.view;
        if (!leaf?.isDeferred || !v || typeof v.title !== "string" || typeof v.icon !== "string") continue;
        if (v.title !== type && v.icon !== "lucide-ghost" && v.icon !== "ghost") continue;
        let to = null;
        try {
          to = typeof name === "function" ? name(v.state && typeof v.state === "object" ? v.state : {}) : name;
        } catch {
          to = null;
        }
        if (!to || !to.title) continue;
        v.title = to.title;
        v.icon = to.icon;
        leaf.updateHeader?.();
        n++;
      }
    }
    if (n) ws.requestSaveLayout?.();
    const w = later ? mainWin() : null;
    if (w) for (const ms of [800, 3e3]) w.setTimeout(() => nameSleepingTabs(app, names, false), ms);
    return n;
  }
  function typeOf(app, file) {
    const path = typeof file === "string" ? file : file?.path;
    if (!path || isTemplatePath(path, coreOption(app, "templates", "folder"))) return null;
    const f = typeof file === "string" ? fileAt(app, file) : file;
    const t = f ? loose(app).metadataCache?.getFileCache?.(f)?.frontmatter?.type : null;
    return typeof t === "string" && t.trim() ? t.trim() : null;
  }
  function folderOf(app, type, path = SCHEMA_PATH) {
    const f = folderIn(schemaOf(app, path), type);
    if (!f) return null;
    return folderVariants(f).find((v) => !!fileAt(app, v)) ?? f;
  }
  function stageOfFolder(app, folderOrNote, path = SCHEMA_PATH) {
    return stageIn(schemaOf(app, path), folderOrNote);
  }
  function typeColor(app, type, path = SCHEMA_PATH) {
    return typeColorIn(schemaOf(app, path), type);
  }
  function dailyFolder(app, path = SCHEMA_PATH) {
    return dailyFolderIn({
      core: coreDailyFolder(app),
      schema: folderIn(schemaOf(app, path), DAILY_TYPE),
      exists: (p) => !!fileAt(app, p)
    });
  }
  function kitFor(app, owner, path = SCHEMA_PATH) {
    if (owner) watchSchema(app, owner, path);
    return {
      version: kitVersion,
      schema: () => schemaOf(app, path),
      load: (force = false) => loadSchema(app, path, force),
      source: () => schemaSource(app, path),
      onChange: (cb) => onSchemaChange(app, cb, path),
      typeOf: (file) => typeOf(app, file),
      folderOf: (type) => folderOf(app, type, path),
      stageOfFolder: (p) => stageOfFolder(app, p, path),
      typeColor: (type) => typeColor(app, type, path),
      dailyFolder: () => dailyFolder(app, path)
    };
  }
  var BADGE_SIZES = {
    20: { radius: 5, icon: 12 },
    24: { radius: 6, icon: 14 },
    28: { radius: 7, icon: 16 },
    40: { radius: 10, icon: 22 }
  };
  var BADGE_STATES = {
    plain: { fill: 16, edge: 40, icon: 100, glow: 0 },
    lit: { fill: 16, edge: 64, icon: 100, glow: 24 },
    quiet: { fill: 10, edge: 26, icon: 88, glow: 0 }
  };
  var BADGE_FILL = BADGE_STATES.plain.fill;
  var BADGE_EDGE = BADGE_STATES.plain.edge;
  var PAPER_PALETTE = {
    input: "#2C47C9",
    control: "#13794A",
    output: "#A0259F",
    refine: "#9A5A06",
    teams: "#5B3AC0"
  };
  var BADGE_FALLBACK_ICON = "file-text";
  function iconIn(schema, type) {
    for (let t = type, depth = 0; t && depth < 10; depth++) {
      const spec = schema.types?.[t];
      if (!spec) return null;
      if (typeof spec.icon === "string" && spec.icon.trim()) return spec.icon.trim();
      t = spec.extends;
    }
    return null;
  }
  var SIZES = [20, 24, 28, 40];
  var toSize = (n) => {
    const v = Number(n);
    if (!Number.isFinite(v)) return 28;
    return SIZES.reduce((best, s) => Math.abs(s - v) < Math.abs(best - v) ? s : best, 28);
  };
  function typeBadgeLook(schema, type, size = 28) {
    const s = toSize(size), dims = BADGE_SIZES[s];
    const spec = type ? schema.types?.[type] : void 0;
    const c = spec ? typeColorIn(schema, type) : null;
    const label = typeof spec?.label === "string" && spec.label.trim() ? spec.label.trim() : type;
    const ink = c ? c.key ? `var(--ik-place-${c.key}, ${c.hex})` : c.hex : "";
    const paperHex = c?.key ? PAPER_PALETTE[c.key] : void 0;
    const paper = c ? c.key ? `var(--ik-place-${c.key}, ${paperHex ?? `color-mix(in srgb, ${c.hex} 62%, #090A0C)`})` : `color-mix(in srgb, ${c.hex} 62%, #090A0C)` : "";
    return {
      type,
      known: !!spec,
      label,
      icon: (spec ? iconIn(schema, type) : null) ?? BADGE_FALLBACK_ICON,
      size: s,
      radius: dims.radius,
      iconSize: dims.icon,
      key: c?.key ?? null,
      hex: c?.hex ?? null,
      ink,
      paper
    };
  }
  function typeBadge(el, o) {
    const schema = o.schema ?? (o.app ? schemaOf(o.app) : defaultSchema());
    const look = typeBadgeLook(schema, o.type, o.size ?? 28);
    const b = newEl(el, "span");
    const cls = ["ik-badge", `ik-badge--${look.size}`];
    if (!look.ink) cls.push("is-neutral");
    if (o.state === "lit" || o.state === "quiet") cls.push(`is-${o.state}`);
    if (o.dashed) cls.push("is-dashed");
    if (o.cls) cls.push(o.cls);
    b.className = cls.join(" ");
    if (look.type) b.setAttribute("data-type", look.type);
    if (look.ink) b.style.setProperty("--ik-badge-ink", look.ink);
    if (look.paper) b.style.setProperty("--ik-badge-paper", look.paper);
    if (o.label === false || !look.label) b.setAttribute("aria-hidden", "true");
    else {
      b.setAttribute("role", "img");
      b.setAttribute("aria-label", look.label);
      b.setAttribute("title", look.label);
    }
    drawIcon(b, o.icon ?? look.icon);
    el.appendChild(b);
    return b;
  }
  function objectAvatar(el, o) {
    const schema = o.schema ?? schemaOf(o.app);
    const type = o.type ?? typeOf(o.app, o.file ?? null) ?? "";
    const size = o.size ?? 28;
    const badge = () => typeBadge(el, { type, size, schema, state: o.state, label: o.label === false ? false : void 0, cls: o.cls });
    const shape = avatarShapeIn(schema, type);
    const src = shape ? avatarSrc(o.app, o.file) : null;
    if (!shape || !src) return badge();
    const doc = docOf(el);
    const box = newEl(doc, "span");
    box.className = ["ik-avatar", `is-${shape}`, o.cls ?? ""].filter(Boolean).join(" ");
    box.style.setProperty("--ik-avatar-size", `${size}px`);
    if (shape === "square") box.style.setProperty("--ik-avatar-radius", `${avatarRadius(size)}px`);
    box.setAttribute("data-type", type);
    const name = typeof o.label === "string" ? o.label : "";
    if (o.label === false || !name) box.setAttribute("aria-hidden", "true");
    else {
      box.setAttribute("role", "img");
      box.setAttribute("aria-label", name);
    }
    const img = newEl(doc, "img");
    img.alt = "";
    img.draggable = false;
    img.decoding = "async";
    img.src = src;
    img.addEventListener("error", () => {
      const holder = newEl(doc, "span");
      box.replaceWith(holder);
      const b = typeBadge(holder, { type, size, schema, state: o.state, label: o.label === false ? false : void 0, cls: o.cls });
      holder.replaceWith(b);
    }, { once: true });
    box.appendChild(img);
    el.appendChild(box);
    return box;
  }
  return __toCommonJS(index_exports);
})();
/* ICOR kit: END */

const __focusModules = {};
const __focusCache = {};
function __focusRequire(name) {
  if (!name.startsWith('./')) return require(name);
  const key = name.slice(2);
  if (__focusCache[key]) return __focusCache[key].exports;
  const mod = { exports: {} };
  __focusCache[key] = mod;
  __focusModules[key](mod, mod.exports, __focusRequire);
  return mod.exports;
}

/* ===== src/attention.js ===== */
__focusModules["attention"] = function (module, exports, require) {
/* THE ATTENTION MODEL: what mattered, how much, when, and who did the work.
 *
 * The window is today plus the last N days. Each note appears once, with a
 * decayed score from concrete signals (file edits, daily-note mentions,
 * backlinks, opens, the AI's work), the most recent day it was touched, its
 * who-did-it mark, and where it sits in the member's life. PROJECTS ARE
 * FIRST-CLASS (2.0.0): a task's activity also counts for the project its
 * `linked_note` points to, so a project that got work this week comes to the
 * centre even when its note was never opened. Pure: everything it reads is
 * passed in, so the gates can feed it a fake vault. */


const S = require('./schema');
const D = require('./dates');
const W = require('./who');
const { makeLifeIndex } = require('./life');
const Words = require('./words');

const META_DIR = '.icor-for-life';
const ATTENTION_DIR = META_DIR + '/icor-for-life-focus';
const ATTENTION_PATH = ATTENTION_DIR + '/attention.json';
const ATTENTION_SCHEMA = 2;

/* What one interaction is worth, and the name its contribution carries in
   `signals`. One table, so the score and the breakdown can never disagree.
   `ai`: a change the AI log or a conversation names. `tasks` is not paid
   for here: it is what a project's tasks carried over to it. */
const SIGNAL_WEIGHTS = { mentions: 3, edits: 2, opens: 2, ai: 1, backlinks: 1 };
const SIGNALS = ['edits', 'mentions', 'backlinks', 'opens', 'ai', 'tasks'];

/* Interactions accumulate per path: the most recent day, a decayed score,
 * the same score split by signal, and the days each kind of sign was left
 * (for the who-did-it mark). */
function makeAccumulator(windowDays, halfLifeDays, minDay = 0) {
  const items = new Map();
  const blank = (path, dayIdx) => {
    const signals = {};
    for (const k of SIGNALS) signals[k] = 0;
    return { path, lastDay: dayIdx, score: 0, signals, byDay: [], days: { member: new Set(), edits: new Set(), ai: new Set(), together: new Set() } };
  };
  return {
    add(path, dayIdx, weight, signal, dayKind) {
      /* 2.14.5: `minDay` leaves out what came after a span's last day (a week the Planner opens the Map on) */
      if (dayIdx < 0 || dayIdx < minDay || dayIdx > windowDays) return;
      let it = items.get(path);
      if (!it) { it = blank(path, dayIdx); items.set(path, it); }
      if (dayIdx < it.lastDay) it.lastDay = dayIdx;
      const gained = weight * Math.pow(0.5, dayIdx / halfLifeDays);
      it.score += gained;
      if (signal && it.signals[signal] !== undefined) it.signals[signal] += gained;
      it.byDay[dayIdx] = (it.byDay[dayIdx] || 0) + gained;
      if (dayKind && it.days[dayKind]) it.days[dayKind].add(dayIdx);
    },
    ensure(path, dayIdx) {
      let it = items.get(path);
      if (!it) { it = blank(path, dayIdx); items.set(path, it); }
      return it;
    },
    items,
  };
}

function isExcluded(path, excludeFolders, includeReadmes, includeSystemFiles, schema) {
  if (!includeReadmes && /(^|\/)README\.md$/i.test(path)) return true;
  if (!includeSystemFiles && S.isSystemPath(path, schema)) return true;
  for (const f of excludeFolders || []) {
    const p = f.endsWith('/') ? f : f + '/';
    if (path === f || path.startsWith(p)) return true;
  }
  return false;
}

/* The frozen historical opens log (data.json, no longer written) and this
 * device's own (local storage), summed per day. Neither input is mutated. */
function mergeOpens(historical, device) {
  const out = {};
  for (const src of [historical, device]) {
    for (const [path, days] of Object.entries(src || {})) {
      const o = out[path] || (out[path] = {});
      for (const [key, count] of Object.entries(days || {})) o[key] = (o[key] || 0) + count;
    }
  }
  return out;
}

/* Keep the opens of the widest range (a quarter) plus a few days. */
const OPENS_KEEP_DAYS = 95;
function pruneOpensLog(log, now) {
  for (const path of Object.keys(log)) {
    for (const key of Object.keys(log[path])) {
      const idx = D.dayIndexOf(key, now);
      if (idx < 0 || idx > OPENS_KEEP_DAYS) delete log[path][key];
    }
    if (!Object.keys(log[path]).length) delete log[path];
  }
  return log;
}

/* A BULK WRITE IS NOT AN EDIT (R2-11): twenty or more files written inside
 * one minute (an install, an unzip, a script) are dated by their `created`
 * property instead of their file time. */
const BULK_WRITE_MIN = 20;
const BULK_WRITE_SPAN_MS = 60 * 1000;

function bulkWrittenPaths(files) {
  const sorted = files
    .filter((f) => f && f.stat && Number.isFinite(f.stat.mtime))
    .sort((a, b) => a.stat.mtime - b.stat.mtime);
  const out = new Set();
  let lo = 0;
  let marked = 0;
  for (let hi = 0; hi < sorted.length; hi++) {
    while (sorted[hi].stat.mtime - sorted[lo].stat.mtime > BULK_WRITE_SPAN_MS) lo++;
    if (hi - lo + 1 >= BULK_WRITE_MIN) {
      for (let k = Math.max(lo, marked); k <= hi; k++) out.add(sorted[k].path);
      marked = hi + 1;
    }
  }
  return out;
}

function frontmatterOf(app, file) {
  const cache = file && app.metadataCache && typeof app.metadataCache.getFileCache === 'function'
    ? app.metadataCache.getFileCache(file) : null;
  return (cache && cache.frontmatter) || null;
}

/* A note's first top-level heading ("# Coffee with Alex"), or null. */
function headingOf(app, file) {
  const cache = file && app.metadataCache && typeof app.metadataCache.getFileCache === 'function'
    ? app.metadataCache.getFileCache(file) : null;
  const h = cache && Array.isArray(cache.headings) ? cache.headings.find((x) => x && x.level === 1) : null;
  return h && typeof h.heading === 'string' ? h.heading : null;
}

/* The local day key in a note's `created` property, or null. */
function createdKeyOf(app, file) {
  const fm = frontmatterOf(app, file);
  const v = fm ? fm.created : null;
  const m = /^(\d{4}-\d{2}-\d{2})(?:$|[T ])/.exec(typeof v === 'string' ? v.trim() : '');
  return m ? m[1] : null;
}

/* A link's target as a vault path, the way Obsidian resolves it. */
function resolverOf(app) {
  const mc = app.metadataCache || {};
  return (linktext, sourcePath, asPath) => {
    const t = String(linktext || '').trim();
    if (!t) return null;
    if (asPath && app.vault && typeof app.vault.getAbstractFileByPath === 'function') {
      for (const p of [t, t + '.md']) {
        const f = app.vault.getAbstractFileByPath(p);
        if (f && f.extension === 'md') return f.path;
      }
      if (asPath === true) return null;
    }
    const f = typeof mc.getFirstLinkpathDest === 'function' ? mc.getFirstLinkpathDest(t, sourcePath || '') : null;
    return f && f.path ? f.path : null;
  };
}

/* Build the model from the vault.
 *   settings: windowDays, halfLifeDays, excludeFolders, includeReadmes,
 *             includeSystemFiles, countFileEdits, opens (merged), schema,
 *             minDay (2.14.5: the most recent day that counts, 0 = today)
 *   extra.aiMarks: Map<path, [{ day, who }]> (who.collectAiWork) */
function buildModel(app, settings, now, extra) {
  const ref = now || new Date();
  const schema = settings.schema || null;
  const N = settings.windowDays;
  const acc = makeAccumulator(N, settings.halfLifeDays || 3, Math.max(0, Number(settings.minDay) || 0));
  const all = app.vault.getMarkdownFiles();
  const bulk = bulkWrittenPaths(all);
  const excluded = (p) => isExcluded(p, settings.excludeFolders, settings.includeReadmes, settings.includeSystemFiles, settings.schema || null);
  const files = all.filter((f) => !excluded(f.path));
  const byPath = new Map(files.map((f) => [f.path, f]));
  const resolved = (app.metadataCache && app.metadataCache.resolvedLinks) || {};
  const fmOf = (path) => frontmatterOf(app, byPath.get(path) || (app.vault.getAbstractFileByPath ? app.vault.getAbstractFileByPath(path) : null));
  const typeOf = (path) => S.typeOfNote(fmOf(path));

  for (const f of files) {
    let editDay;
    if (bulk.has(f.path)) {
      const key = createdKeyOf(app, f);
      editDay = key ? D.dayIndexOf(key, ref) : -1;
    } else {
      editDay = D.dayIndexOfMtime(f.stat.mtime, ref);
    }
    /* 1) edits, from the file's own time (switchable) */
    if (settings.countFileEdits !== false) acc.add(f.path, editDay, SIGNAL_WEIGHTS.edits, 'edits', 'edits');
    const links = resolved[f.path] || {};
    const isDaily = D.DAILY_NOTE_RE.test(f.basename);
    const noteDay = isDaily ? D.dayIndexOf(f.basename, ref) : -1;
    for (const target of Object.keys(links)) {
      if (!byPath.has(target) || target === f.path) continue;
      /* 2) daily-note mentions, dated by the note's own day: the member's own words */
      if (isDaily && noteDay >= 0) acc.add(target, noteDay, SIGNAL_WEIGHTS.mentions, 'mentions', 'member');
      /* 3) backlinks anywhere, dated by the source's edit day */
      else if (editDay >= 0) acc.add(target, editDay, SIGNAL_WEIGHTS.backlinks, 'backlinks');
    }
  }
  /* 4) opens logged by the plugin: the member's */
  for (const [path, days] of Object.entries(settings.opens || {})) {
    if (!byPath.has(path)) continue;
    for (const [key, count] of Object.entries(days)) {
      acc.add(path, D.dayIndexOf(key, ref), SIGNAL_WEIGHTS.opens * Math.min(count, 5), 'opens', 'member');
    }
  }
  /* 5) the AI's work, from its log and the conversations */
  /* An AI never writes in daily notes (AGENTS.md): a conversation that names
     one read it, so a daily note keeps the member's mark. */
  const aiMarks = (extra && extra.aiMarks) || new Map();
  for (const [path, list] of aiMarks) {
    if (!byPath.has(path)) continue;
    if (D.DAILY_NOTE_RE.test(byPath.get(path).basename) || S.isKindOf(schema, typeOf(path), S.T.scratchpad)) continue;
    for (const m of list) acc.add(path, m.day, SIGNAL_WEIGHTS.ai, 'ai', m.who === W.WHO.together ? 'together' : 'ai');
  }

  /* 6) a task's work counts for its project */
  const resolve = resolverOf(app);
  const life = makeLifeIndex({ schema, typeOf, frontmatter: fmOf, resolve: (t, src) => {
    const p = resolve(t, src, false);
    return p && byPath.has(p) ? p : null;
  } });
  for (const it of [...acc.items.values()]) {
    const project = life.projectOfTask(it.path);
    if (!project || !byPath.has(project)) continue;
    const p = acc.ensure(project, it.lastDay);
    if (it.lastDay < p.lastDay) p.lastDay = it.lastDay;
    p.score += it.score;
    p.signals.tasks += it.score;
    it.byDay.forEach((v, d) => { if (v) p.byDay[d] = (p.byDay[d] || 0) + v; });
    for (const k of Object.keys(p.days)) for (const d of it.days[k]) p.days[k].add(d);
  }

  const nodes = [];
  for (const it of acc.items.values()) {
    const fm = fmOf(it.path) || {};
    const type = S.typeOfNote(fm);
    if (!settings.includeSystemFiles && S.isSystemType(schema, type)) continue;
    const where = life.lifeOf(it.path);
    const days = { member: [...it.days.member], edits: [...it.days.edits], ai: [...it.days.ai], together: [...it.days.together] };
    nodes.push({
      path: it.path,
      name: Words.displayName(schema, { type, basename: it.path.replace(/\.md$/, '').split('/').pop(), frontmatter: fm, heading: headingOf(app, byPath.get(it.path)) }),
      type,
      entity: S.isEntity(schema, type),
      lastDay: it.lastDay,
      score: it.score,
      signals: it.signals,
      who: W.whoOf(days),
      status: S.isKindOf(schema, type, S.T.project) ? S.projectStatusOf(fm) : null,
      keyElements: where.keyElements,
      goals: where.goals,
      projects: where.projects,
      days,
      /* 2.5.0: the decayed score per day index (0 = today), for the List's 7-day bars */
      byDay: Array.from({ length: N + 1 }, (_, d) => Math.round((it.byDay[d] || 0) * 1000) / 1000),
    });
  }
  nodes.sort((a, b) => a.path < b.path ? -1 : 1);

  /* edges among surviving nodes, both directions deduped */
  const have = new Set(nodes.map((n) => n.path));
  const edges = [];
  const seen = new Set();
  for (const src of Object.keys(resolved)) {
    if (!have.has(src)) continue;
    for (const dst of Object.keys(resolved[src])) {
      if (!have.has(dst) || src === dst) continue;
      const key = src < dst ? src + '\n' + dst : dst + '\n' + src;
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push([src, dst]);
    }
  }
  /* a task to its project, drawn like a link */
  for (const n of nodes) {
    const p = life.projectOfTask(n.path);
    if (!p || !have.has(p)) continue;
    const key = n.path < p ? n.path + '\n' + p : p + '\n' + n.path;
    if (!seen.has(key)) { seen.add(key); edges.push([n.path, p]); }
  }
  return { nodes, edges, windowDays: N };
}

/* ------------------------------------------------------------ the file */

function round3(n) { return Math.round(n * 1000) / 1000; }

/* Score first, then the more recently touched, then the path. */
function rankNodes(nodes) {
  return nodes.slice().sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (a.lastDay !== b.lastDay) return a.lastDay - b.lastDay;
    return a.path < b.path ? -1 : 1;
  });
}

function topAttention(nodes, limit) {
  const n = Math.max(1, Math.floor(limit || 10));
  return rankNodes(nodes).slice(0, n);
}

/* One node as a row of attention.json. */
function attentionItem(node, now) {
  const s = node.signals || {};
  const signals = {};
  for (const k of SIGNALS) signals[k] = round3(s[k] || 0);
  const lastSeen = D.dayKeyAgo(node.lastDay, now);
  return {
    path: node.path,
    name: node.name,
    type: node.type,
    score: round3(node.score),
    last_seen: lastSeen,
    lastTouched: lastSeen,
    who: node.who || W.WHO.me,
    key_elements: (node.keyElements || []).slice(),
    goals: (node.goals || []).slice(),
    projects: (node.projects || []).slice(),
    signals,
  };
}

/* attention.json, version 2: every note in the window, ranked, with its
 * who-did-it mark; the projects with their roll-up; how many notes each of
 * the three marks has; the saved views. Read by the AI ("what did we work
 * on together this week?") and by scripts. */
function attentionPayload(model, settings, now, more) {
  const ref = now || new Date();
  const schema = (settings || {}).schema || null;
  const ranked = rankNodes(model.nodes || []);
  const counts = { me: 0, together: 0, ai: 0 };
  for (const n of ranked) counts[n.who || W.WHO.me] += 1;
  const extra = more || {};
  const stats = extra.projectStats || new Map();
  return {
    schema: ATTENTION_SCHEMA,
    generated_at: ref.toISOString(),
    window_days: model.windowDays,
    count_file_edits: (settings || {}).countFileEdits !== false,
    who: counts,
    items: ranked.map((n) => attentionItem(n, ref)),
    projects: ranked.filter((n) => S.isKindOf(schema, n.type, S.T.project) || n.status).map((n) => {
      const st = stats.get(n.path) || null;
      return {
        path: n.path,
        name: n.name,
        status: n.status || S.PROJECT_STATUS.active,
        score: round3(n.score),
        who: n.who || W.WHO.me,
        last_seen: D.dayKeyAgo(n.lastDay, ref),
        from_tasks: round3((n.signals && n.signals.tasks) || 0),
        open_tasks: st ? st.openTasks : null,
        overdue_tasks: st ? st.overdueTasks : null,
      };
    }),
    views: (extra.views || []).map((v) => ({ name: v.name, filters: v.filters, pinned: !!v.pinned })),
  };
}

/* The map draws at most this many notes (pairwise separation is O(n²)). */
const MAX_MAP_NODES = 300;

function capForMap(model, max) {
  const limit = max > 0 ? max : MAX_MAP_NODES;
  if (model.nodes.length <= limit) return Object.assign({}, model, { hidden: 0 });
  const keep = new Set(model.nodes.slice()
    .sort((a, b) => (b.score - a.score) || (a.lastDay - b.lastDay) || (a.path < b.path ? -1 : 1))
    .slice(0, limit)
    .map((n) => n.path));
  return {
    nodes: model.nodes.filter((n) => keep.has(n.path)),
    edges: model.edges.filter(([a, b]) => keep.has(a) && keep.has(b)),
    windowDays: model.windowDays,
    hidden: model.nodes.length - keep.size,
  };
}

module.exports = {
  META_DIR, ATTENTION_DIR, ATTENTION_PATH, ATTENTION_SCHEMA, SIGNAL_WEIGHTS, SIGNALS,
  makeAccumulator, isExcluded, mergeOpens, pruneOpensLog, OPENS_KEEP_DAYS, bulkWrittenPaths, BULK_WRITE_MIN,
  BULK_WRITE_SPAN_MS, frontmatterOf, headingOf, createdKeyOf, resolverOf, buildModel, round3, rankNodes, topAttention,
  attentionItem, attentionPayload, MAX_MAP_NODES, capForMap,
};
};

/* ===== src/board.js ===== */
__focusModules["board"] = function (module, exports, require) {
/* THE INKLINERL SHAPE OF FOCUS (2.5.0): what Today, Map and List show, worked out without drawing anything.
 *
 * 4 Dec 2026: Focus was "currently confusing … might be much more straightforward". The redesign (the Linear
 * study's plan §4, mockups focus2-today, focus2-map and focus2-list) gives all three views one shell: a title, one
 * status line, the work in groups in order of urgency, the selected item in Context (2.9.0) with its actions and keys.
 * Everything a gate can check lives here, pure: the sections of Today and their rows, each area's share of the
 * attention, the Map's status line, the attention tiers, the who counts, the 7-day bars, the day words, and the
 * arrow-key walk over rows and cells. */


const S = require('./schema');
const D = require('./dates');
const W = require('./who');
const Intake = require('./intake');

/* How many projects Today lists before "n more". */
const PROJECTS_SHOWN = 5;
/* How many cells an area shows on the Map before "n more". */
const AREA_SHOWN = 24;
/* The view switch: Today · Map · List, keys 1 2 3. */
const VIEW_KEYS = { 1: 'today', 2: 'map', 3: 'list' };

const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/* "today", "yesterday", a weekday within the week ("Tue"), a date beyond it ("21 Nov"). Pure. */
function dayWord(dayIdx, now) {
  const ref = now || new Date();
  if (dayIdx == null || dayIdx < 0) return '';
  if (dayIdx === 0) return 'today';
  if (dayIdx === 1) return 'yesterday';
  const d = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() - dayIdx);
  if (dayIdx < 7) return SHORT_DAYS[d.getDay()];
  return `${d.getDate()} ${SHORT_MONTHS[d.getMonth()]}`;
}

/* A day key as Today says it beside a task: "today", "Wed", "21 Nov" (past or this week). Pure. */
function dayKeyWord(key, now) {
  const ref = now || new Date();
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(key || ''));
  if (!m) return '';
  const idx = D.dayIndexOf(key, ref);
  if (idx >= 0) return dayWord(idx, ref);
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  const ahead = Math.round((d - new Date(ref.getFullYear(), ref.getMonth(), ref.getDate())) / 86400000);
  if (ahead === 1) return 'tomorrow';
  if (ahead < 7) return SHORT_DAYS[d.getDay()];
  return `${d.getDate()} ${SHORT_MONTHS[d.getMonth()]}`;
}

/* A past day of an OPEN task as Today warns about it (2.12.0, 5 Dec 2026: "show overdue/past dates red"): the
   word always comes with the red, never the colour alone. "Yesterday" for the day before, "Overdue · Wed" or
   "Overdue · 21 Nov" for an older one, "Overdue" when the day is not known but the task is late. A done task, a day
   today or ahead: null (past days on done tasks stay neutral). Pure. */
function lateText(key, now, { done = false, late = false } = {}) {
  if (done) return null;
  const idx = D.dayIndexOf(key, now || new Date());
  if (idx === 1) return 'Yesterday';
  if (idx > 1) return `Overdue · ${dayKeyWord(key, now)}`;
  return late && idx < 0 && !/^\d{4}-\d{2}-\d{2}/.test(String(key || '')) ? 'Overdue' : null;
}

/* ------------------------------------------------------------------ Today */

/* How many things need you, as Today lists them: each overdue task, the Inbox when it has overflowed, each project. */
function needCount(data) {
  const needs = data.needs || [];
  const overdue = (data.overdue || []).length;
  return needs.filter((n) => n.kind !== 'overdue').length + (needs.some((n) => n.kind === 'overdue') ? overdue : 0);
}

/* The status line of Today: "Friday 4 December · 0 of 6 h planned · 28 things need you", as parts so the numbers can
   stand out. Without the Planner there is no planned time; with nothing to do it says so. Pure. */
function todayStatus(data) {
  const parts = [{ text: D.longDate(data.now) }];
  const t = data.planner && data.planner.today;
  if (t) {
    const planned = Math.max(0, t.plannedMinutes || 0);
    const cap = Math.max(0, t.capacityMinutes || 0);
    const num = cap ? `${hours(planned)} of ${hours(cap)}` : hours(planned);
    parts.push({ strong: num, text: ' planned' });
  }
  const n = needCount(data);
  if (n) parts.push({ strong: String(n), text: n === 1 ? ' thing needs you' : ' things need you' });
  else parts.push({ text: (data.calm && data.calm.line) || 'Everything is under control' });
  return parts;
}

/* Minutes as the status line says them: "0", "6 h", "1 h 30". */
function hours(min) {
  const n = Math.max(0, Math.round(Number(min) || 0));
  if (!n) return '0';
  const h = Math.floor(n / 60), m = n % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h`;
}

/* The sections of Today, in order of urgency: Your day, Overdue, Inbox, then the projects that need you. A section
 * with nothing in it is left out. Each row is { id, kind, title, meta: [..], ... } with what Context needs.
 * `opts.nameOf(path)` names a goal or project; `opts.expanded` lists sections shown whole. Pure. */
function todaySections(data, opts = {}) {
  const nameOf = opts.nameOf || ((p) => String(p || '').replace(/\.md$/, '').split('/').pop());
  const expanded = new Set(opts.expanded || []);
  const now = data.now;
  const out = [];

  /* Your day: the Highlight slot, the Weekly Goals still open, the next event, the day's next tasks */
  const p = data.planner;
  if (p && (p.today || p.week)) {
    const rows = [];
    const week = p.week;
    const hl = week && week.highlight;
    if (hl) {
      rows.push({ id: 'hl:' + (hl.path || hl.title), kind: 'highlight', title: hl.title, path: hl.path, done: hl.done, project: hl.project || null,
        meta: [hl.done ? 'Highlight · done' : 'Highlight · today'] });
    } else if (week) {
      const open = week.goals.filter((g) => !g.done).length;
      if (week.goals.length && !open) {
        /* 2.14.2 (validation week 2, Sunday): every Weekly Goal is done, so none can be today's Highlight. One of today's
           open tasks is offered instead; with none, nothing is asked */
        const goalPaths = new Set(week.goals.map((g) => g.path).filter(Boolean));
        const task = ((p.today && p.today.tasks) || []).find((t) => t && !t.done && !goalPaths.has(t.path));
        if (task) {
          rows.push({ id: 'hl:choose', kind: 'choose-highlight', title: 'Choose today\'s Highlight', quiet: true, allDone: true,
            meta: [`Weekly Goals done · or ${task.title || nameOf(task.path)}`], over: 0, open: 0,
            task: { path: task.path, title: task.title || nameOf(task.path) } });
        }
      } else {
        rows.push({ id: 'hl:choose', kind: 'choose-highlight', title: 'Choose today\'s Highlight', quiet: true,
          meta: [week.goals.length ? `from your ${week.goals.length} Weekly ${week.goals.length === 1 ? 'Goal' : 'Goals'}` : 'no Weekly Goals yet'],
          over: Math.max(0, week.goals.length - (week.limit || 5)), open });
      }
    }
    /* the Weekly Goals planned on today (the Highlight is one of them); the rest of the week stays in the Planner */
    if (week) {
      for (const g of week.goals) {
        if (g.done || g.plannedDay !== data.today || (hl && g.path && g.path === hl.path)) continue;
        rows.push({ id: 'goal:' + (g.path || g.title), kind: 'goal', title: g.title, path: g.path, project: g.project || null,
          meta: ['Weekly Goal · today'] });
      }
    }
    if (Array.isArray(p.events)) {
      const nowIso = D.todayKey(now) + 'T' + String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
      const coming = p.events.filter((e) => e && (e.allDay || !e.end || String(e.end) >= nowIso));
      const todays = coming.filter((e) => String(e.start || '').slice(0, 10) === data.today);
      if (todays.length) {
        const e = todays[0];
        rows.push({ id: 'event:' + (e.start || '') + (e.title || ''), kind: 'event', title: e.title || 'Busy',
          meta: [e.allDay ? 'all day' : (D.clockOf(e.start) || '')].concat(todays.length > 1 ? [`${todays.length - 1} more today`] : []) });
      } else {
        const next = coming[0];
        rows.push({ id: 'event:none', kind: 'no-event', title: 'No events today', quiet: true,
          meta: next ? [`next: ${dayKeyWord(String(next.start || '').slice(0, 10), now)} ${next.allDay ? '' : (D.clockOf(next.start) || '')} ${next.title || ''}`.replace(/\s+/g, ' ').trim()] : [] });
      }
    }
    const goalPaths = new Set(week ? week.goals.map((g) => g.path).filter(Boolean) : []);
    const tasks = ((p.today && p.today.tasks) || []).filter((t) => t && !t.done && !goalPaths.has(t.path)).slice(0, 3);
    for (const t of tasks) {
      rows.push({ id: 'task:' + t.path, kind: 'task', title: t.title || nameOf(t.path), path: t.path, project: typeof t.linkedNote === 'string' ? t.linkedNote : null,
        meta: [t.durationMinutes ? D.minutesText(t.durationMinutes) : 'today'] });
    }
    const openCount = ((p.today && p.today.tasks) || []).filter((t) => t && !t.done).length;
    if (rows.length) out.push({ id: 'day', title: 'Your day', icon: 'sun', count: `${openCount} open`, rows });
  }

  /* Overdue: each task with the day it was due (never one already in Your day: one fact in one place) */
  const inDay = new Set(out.length ? out[0].rows.map((r) => r.path).filter(Boolean) : []);
  const overdue = (data.overdue || []).filter((t) => !inDay.has(t.path)).map((t) => ({ id: 'overdue:' + t.path, kind: 'overdue', title: t.title, path: t.path,
    due: t.lateDay || t.due || t.plannedDay || null,
    /* 3.0.2: the two days apart, so Context says which one is late (Planned or Due) and changes the right one */
    dueDay: t.due || null, plannedDay: t.plannedDay || null,
    /* 2.12.0: the day it was due is the row's warning, in red with its word ("Yesterday", "Overdue · Wed"); 3.0.2: the
       day that is late (a task planned Thursday and due tomorrow is late since Thursday) */
    late: lateText(t.lateDay || t.due || t.plannedDay, now, { done: !!t.done, late: true }),
    meta: t.project ? [nameOf(t.project)] : [] }));
  if (overdue.length) {
    /* every one of them in no project: the head says it once, the rows drop it */
    const loose = (data.overdue || []).every((t) => !t.project);
    const whole = expanded.has('overdue') || overdue.length <= PROJECTS_SHOWN + 1;
    out.push({ id: 'overdue', title: loose ? 'Overdue, not in a project' : 'Overdue', icon: 'clock', count: String(overdue.length),
      rows: whole ? overdue : overdue.slice(0, PROJECTS_SHOWN), more: whole ? 0 : overdue.length - PROJECTS_SHOWN });
  }

  /* Inbox: one row */
  const inbox = data.inbox;
  /* 2.14.2: the Inbox number, the same as the Inbox view's and the navigation's */
  const open = inbox ? (Number(inbox.total) || 0) : 0;
  if (open > 0) {
    out.push({ id: 'inbox', title: 'Inbox', icon: 'inbox', count: String(open), rows: [{
      id: 'inbox', kind: 'inbox', title: Intake.totalText(open),
      meta: inbox.oldestDays != null && inbox.oldestDays > 0 ? [`oldest ${inbox.oldestDays} ${inbox.oldestDays === 1 ? 'day' : 'days'}`] : [],
    }] });
  }

  /* The projects that need you */
  const projectNeeds = (data.needs || []).filter((n) => n.kind === 'project');
  if (projectNeeds.length) {
    const byPath = new Map(((data.projects && data.projects.projects) || []).map((x) => [x.path, x]));
    const allNoNext = projectNeeds.every((n) => n.reasons.includes('no next task'));
    const rows = projectNeeds.map((n) => {
      const pr = byPath.get(n.path) || {};
      return { id: 'project:' + n.path, kind: 'project', title: n.title, path: n.path, reasons: n.reasons, project: pr,
        meta: projectMeta(n, pr, { nameOf, now, touchedDay: data.touched ? data.touched.get(n.path) : null, sectionSays: allNoNext ? 'no next task' : null }) };
    });
    const whole = expanded.has('projects') || rows.length <= PROJECTS_SHOWN + 1;
    out.push({ id: 'projects', title: allNoNext ? 'Projects without a next task' : 'Projects that need you', icon: 'folder-kanban',
      type: S.T.project, count: String(rows.length), rows: whole ? rows : rows.slice(0, PROJECTS_SHOWN), more: whole ? 0 : rows.length - PROJECTS_SHOWN });
  }
  return out;
}

/* A project row's meta on Today: what else is wrong (the section's own reason left out: a row under a head drops the
   word the head already says), its goal or "no goal", and the day it was last touched. Pure. */
function projectMeta(need, project, { nameOf, now, touchedDay, sectionSays } = {}) {
  const out = [];
  for (const r of need.reasons || []) {
    if (r === sectionSays || r === 'no goal' || /^untouched|^not touched/.test(r)) continue;
    out.push(r);
  }
  const goal = project && project.goal;
  out.push(goal ? (nameOf ? nameOf(goal) : goal) : 'no goal');
  const days = [touchedDay, project && project.lastActivity ? activityIndex(project.lastActivity, now) : null].filter((d) => d != null && d >= 0);
  if (days.length) out.push(dayWord(Math.min(...days), now));
  else if ((need.reasons || []).some((r) => /^not touched/.test(r))) out.push('not lately');
  return out;
}

function activityIndex(v, now) {
  const ms = typeof v === 'number' ? v : Date.parse(v);
  if (!Number.isFinite(ms) || ms <= 0) return null;
  return D.dayIndexOfMtime(ms, now || new Date());
}

/* The words under a project's name (the Map, the List): "Needs you: no next task, and no goal it serves." Pure. */
function needsSentence(reasons) {
  const words = (reasons || []).map((r) => (r === 'no goal' ? 'no goal it serves' : r));
  if (!words.length) return '';
  const list = words.length === 1 ? words[0] : `${words.slice(0, -1).join(', ')}, and ${words[words.length - 1]}`;
  return `Needs you: ${list}.`;
}

/* ------------------------------------------------------------------ Map and List */

/* What a node gives to the shares: a project's own work, not its tasks' too (they are counted on the tasks). */
function shareScore(node, schema) {
  const s = Math.max(0, Number(node.score) || 0);
  if (node.signals && S.isKindOf(schema, node.type, S.T.project)) return Math.max(0, s - (Number(node.signals.tasks) || 0));
  return s;
}

/* Each area (Key Element) with its share of the attention, busiest first (spec of 3 Dec, "Areas of life"). An item
 * is listed once, under its first Key Element; its score is split evenly over all of them. Items with no Key Element
 * go to "Not connected". A Key Element's own note counts for its area but is not listed in it (`self`).
 * Returns { areas: [{ key, share, nodes, who, self }], none: { share, nodes, who }, total }.
 * Shares are 0..1 and add up to 1 (with "Not connected"). Pure. */
function areaShares(nodes, schema) {
  const areas = new Map();
  const none = { key: '', share: 0, sum: 0, nodes: [], who: whoCounts([]) };
  let total = 0;
  const area = (k) => {
    if (!areas.has(k)) areas.set(k, { key: k, share: 0, sum: 0, nodes: [], who: null });
    return areas.get(k);
  };
  for (const n of nodes || []) {
    const kes = (n.keyElements || []).filter((k) => k && k !== n.path);
    const own = S.isKindOf(schema, n.type, S.T.keyElement) ? [n.path] : [];
    const list = kes.length ? kes : own;
    const sc = shareScore(n, schema);
    total += sc;
    if (!list.length) { none.sum += sc; none.nodes.push(n); continue; }
    for (const k of list) area(k).sum += sc / list.length;
    /* a Key Element's own note is its group's head, never a cell or row inside itself (one fact in one place) */
    if (kes.length) area(list[0]).nodes.push(n); else area(list[0]).self = n;
  }
  const out = [...areas.values()];
  /* an area with nothing but its own note keeps that note, so the area is never an empty group */
  for (const a of out) if (!a.nodes.length && a.self) a.nodes.push(a.self);
  for (const a of out) { a.share = total ? a.sum / total : 0; a.who = whoCounts(a.nodes); }
  none.share = total ? none.sum / total : 0;
  none.who = whoCounts(none.nodes);
  out.sort((a, b) => b.sum - a.sum || b.nodes.length - a.nodes.length || String(a.key).localeCompare(String(b.key)));
  return { areas: out, none, total };
}

/* A share as the legend says it: "48%", "<1%", "0". Pure. */
function pct(share) {
  if (!share) return '0';
  const p = Math.round(share * 100);
  return p < 1 ? '<1%' : `${p}%`;
}

/* The range as the status line says it: "your week", "today", "the last 14 days", "your month", "your quarter";
   on a span of days (2.14.5, V.spanOf) "this week", "last week" or its days. */
function rangeWords(range, span) {
  if (span) return span.words;
  if (range === 0) return 'today';
  if (range === 7) return 'your week';
  if (range === 30) return 'your month';
  if (range === 90) return 'your quarter';
  return `the last ${range} days`;
}

/* The map estimates activity, never hours or progress. */
function mapStatus(areas, zero, range, who, notLinked = 0, days = null) {
  const top = (areas || []).find((a) => a.share > 0);
  const prefix = who === 'together' ? 'With AI, ' : who === 'ai' ? 'For the AI alone, ' : who === 'me' ? 'On your own, ' : '';
  const span = rangeWords(range, days);
  const scope = span.charAt(0).toUpperCase() + span.slice(1);
  let lead;
  if (!top && notLinked > 0) lead = `${scope} · No recorded activity linked to your life map.`;
  else if (!top) lead = days ? `Nothing ${days.when}.` : range === 0 ? 'Nothing today yet.' : `Nothing in ${range} days.`;
  else if (notLinked >= 0.5) lead = `${scope} · ${prefix}${pct(notLinked)} of recorded activity was unlinked. ${top.name} led the rest.`;
  else lead = `${scope} · ${prefix}${top.name} accounted for ${pct(top.share)} of recorded activity.`;
  const none = (zero || []).length ? zero[0] : null;
  return { lead, none, more: Math.max(0, (zero || []).length - 1) };
}

/* Lit, plain or quiet, by rank among the nodes shown: the top fifth lit, the lowest 30 % quiet. Map<path, tier>. */
function tiers(nodes) {
  const ranked = (nodes || []).slice().sort((a, b) => (b.score || 0) - (a.score || 0) || String(a.path).localeCompare(String(b.path)));
  const n = ranked.length;
  const lit = Math.max(n >= 3 ? 1 : 0, Math.floor(n * 0.2));
  const quietFrom = n - Math.floor(n * 0.3);
  const out = new Map();
  ranked.forEach((x, i) => out.set(x.path, i < lit ? 'lit' : i >= quietFrom ? 'quiet' : 'plain'));
  return out;
}

/* How many of the nodes each of you did: { me, together, ai }. Pure. */
function whoCounts(nodes) {
  const c = { me: 0, together: 0, ai: 0 };
  for (const n of nodes || []) c[n.who === W.WHO.ai ? 'ai' : n.who === W.WHO.together ? 'together' : 'me'] += 1;
  return c;
}

/* A node's attention over the last `days` days, oldest first, each 0..1 of its busiest day (0 = nothing that day).
 * From `byDay` (the decayed score per day index) when the model has it, else the days a sign was left. Pure. */
function dayBars(node, days = 7) {
  const out = new Array(days).fill(0);
  const by = node && Array.isArray(node.byDay) ? node.byDay : null;
  if (by) {
    for (let i = 0; i < days; i++) out[days - 1 - i] = Math.max(0, Number(by[i]) || 0);
  } else if (node && node.days) {
    for (const k of ['member', 'edits', 'ai', 'together']) for (const d of node.days[k] || []) if (d >= 0 && d < days) out[days - 1 - d] += 1;
  }
  const max = Math.max(0, ...out);
  return out.map((v) => (max ? Math.round((v / max) * 100) / 100 : 0));
}

/* The who of a node in words, for Context: "You", "You and the AI", "The AI alone". */
function whoWords(who) {
  return who === W.WHO.together ? 'You and the AI' : who === W.WHO.ai ? 'The AI alone' : 'You';
}

/* ------------------------------------------------------------------ the arrow keys */

/* Where an arrow key goes among rows and cells laid out on screen. `rects`: [{ left, top, right, bottom }] in reading
 * order; `index`: the selected one. ←/→ walk the reading order; ↑/↓ go to the nearest box in the next line above or
 * below (nearest by horizontal centre), across section borders; Home/End the first and last. -1 when it stays. Pure. */
function moveTarget(rects, index, key) {
  const n = (rects || []).length;
  if (!n) return -1;
  if (index < 0 || index >= n) return key === 'ArrowUp' || key === 'End' ? n - 1 : 0;
  if (key === 'Home') return 0;
  if (key === 'End') return n - 1;
  if (key === 'ArrowLeft') return index > 0 ? index - 1 : -1;
  if (key === 'ArrowRight') return index < n - 1 ? index + 1 : -1;
  if (key !== 'ArrowDown' && key !== 'ArrowUp') return -1;
  const cur = rects[index];
  const cx = (cur.left + cur.right) / 2;
  const down = key === 'ArrowDown';
  let lineTop = null;
  for (let i = 0; i < n; i++) {
    const r = rects[i];
    if (down ? r.top >= cur.bottom - 1 : r.bottom <= cur.top + 1) {
      if (lineTop == null || (down ? r.top < lineTop : r.top > lineTop)) lineTop = r.top;
    }
  }
  if (lineTop == null) return -1;
  let best = -1, bestD = Infinity;
  for (let i = 0; i < n; i++) {
    const r = rects[i];
    if (Math.abs(r.top - lineTop) > 1) continue;
    const d = Math.abs((r.left + r.right) / 2 - cx);
    if (d < bestD) { bestD = d; best = i; }
  }
  return best;
}

/* The last line of a note with words in it, its properties and headings' marks left out, cut at 160 letters. Pure. */
function lastLineOfText(text) {
  const body = String(text || '').replace(/^---\n[\s\S]*?\n---\n?/, '');
  const lines = body.split('\n').map((l) => l.replace(/^\s*(#{1,6}\s+|[-*+]\s+(\[.\]\s+)?|>\s*|\d+\.\s+)/, '').trim()).filter((l) => l && !/^(---|```|%%|!\[\[)/.test(l));
  const last = lines.length ? lines[lines.length - 1] : '';
  return last.length > 160 ? last.slice(0, 157).trimEnd() + '…' : last || null;
}

/* The view a digit switches to (1 Today, 2 Map, 3 List), or null. Saved views take Shift with the digit. Pure. */
function viewForDigit(key) { return VIEW_KEYS[String(key)] || null; }

module.exports = {
  PROJECTS_SHOWN, AREA_SHOWN, VIEW_KEYS, needCount, dayWord, dayKeyWord, lateText, todayStatus, hours, todaySections, projectMeta, needsSentence,
  shareScore, areaShares, pct, rangeWords, mapStatus, tiers, whoCounts, dayBars, whoWords, moveTarget, viewForDigit, lastLineOfText, activityIndex,
};
};

/* ===== src/context.js ===== */
__focusModules["context"] = function (module, exports, require) {
/* FOCUS IN CONTEXT (2.9.0, ICOR-71): the selected item lives in the right sidebar's Context tab.
 *
 * Spec: "design - Agenda and Context sidebar" (5 Dec 2026), decisions 5 and 6 and the row for Focus in "Every context,
 * per view". Up to 2.8 the selected row opened in a detail column inside Focus's own pane; that column is gone. Today,
 * Map and List (`icor-focus-view`) and the Inbox (`icor-focus-inbox`) take the whole main area, and what the column
 * said is drawn as two Context parts through the ICOR kit (kit 1.7.0, `IcorKit.contextPart`):
 *
 *   focus-selected        "Selected in Focus": the kind and state, the title, why it needs you, its properties, the last
 *                         line, then Do with keys (Add a next task T, Ask Holista A, Open ↵, Pause P; Set goal G sits
 *                         on the Goal property, so no fact is said twice).
 *   focus-inbox-selected  "Selected in Inbox": the line or the file or source, where it came from, Carry on with keys.
 *
 * Selecting (decision 5): a click, a tap or Space on a row shows it in Context and opens the sidebar (the kit decides,
 * with the shared "Open the sidebar when I select something" setting); an arrow that moves the selection only updates
 * Context, never opens it. On a phone a tap opens the item's own page; an item with no page of its own (the Inbox row
 * "73 things to process") opens the drawer. The keys still work in the view: its own key handler runs the selected
 * item's actions (T G A P …), exactly as the Do list in Context shows them.
 *
 * "Add a next task" (P1.2): the row turns into a field in Context; Enter adds the task through ICOR Planner's
 * api.addTask, linked to the project, and the project leaves "Projects without a next task" when Focus draws again.
 *
 * Focus is also a fallback host for Context (the kit's claim order: Objects, Planner, Focus …), so the parts show with
 * ICOR Objects off. The pure half (partSpecs, selectionDecision, kitStateOf, doActions, propAction, footKeys) is for
 * the gates. */


/* global IcorKit: the ICOR kit, at the top of main.js */
const obsidian = require('obsidian');

const PART_FOCUS = 'focus-selected';
const PART_INBOX = 'focus-inbox-selected';
const VIEW_FOCUS = 'icor-focus-view';
const VIEW_INBOX = 'icor-focus-inbox';

/* The letters an action may carry, for the part's own keys (the kit runs them when the focused row takes none). */
const ACTION_LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

/* What a selection does (decision 5). `how`: 'click' (a click or tap), 'key' (Space on the row), 'arrow' (the arrows
   moved it), 'settle' (a redraw kept or took a selection). Returns { act: 'show', open, noPage } to hand the kit,
   { act: 'page' } to open the item's own page (a phone's tap on an item that has one), or { act: 'refresh' }. Pure. */
function selectionDecision({ how, mobile = false, hasPage = true }) {
  if (how === 'click' || how === 'key') {
    if (mobile && hasPage && how === 'click') return { act: 'page' };
    return { act: 'show', open: true, noPage: !!mobile && !hasPage };
  }
  if (how === 'arrow') return { act: 'show', open: false, noPage: false };
  return { act: 'refresh' };
}

/* Focus's glyph names to the kit's work states (shape says the state, only done is green). Pure. */
function kitStateOf(glyph) {
  return ({ open: 'open', started: 'started', waiting: 'paused', done: 'done', dropped: 'dropped', captured: 'captured' })[glyph] || 'open';
}

/* The actions the Do list shows: those not sitting on a property (Set goal G sits on Goal). Pure. */
function doActions(sub) {
  return ((sub && sub.actions) || []).filter((a) => !a.prop);
}

/* The action a property carries ("Set goal" with G), or null. Pure. */
function propAction(sub, prop) {
  if (!prop || !prop.action) return null;
  return ((sub && sub.actions) || []).find((a) => a.id === prop.action) || null;
}

/* The key an action shows as one lower-case letter, or null (↵ and ⌘↵ are not letters). Pure. */
function letterOf(a) {
  return a && typeof a.key === 'string' && /^[A-Za-z]$/.test(a.key) ? a.key.toLowerCase() : null;
}

/* The view's foot (decision 6): "↑↓ move · ↵ open · ⌘⇧J details · 1–3 views"; the Inbox has no views to switch. Each
   entry is [caps, label]. Pure. */
function footKeys(tab, mac = true) {
  /* 2.10.0: the circular Map moves in every direction and has its areas: "←↑↓→ move · ↵ open · ⌘↓ next area · ⌘↵ new tab" */
  if (tab === 'map-circle') {
    return [[['←', '↑', '↓', '→'], 'move'], [['↵'], 'open'], [mac ? ['⌘', '↓'] : ['Alt', '↓'], 'next area'], [mac ? ['⌘', '↵'] : ['Ctrl', '↵'], 'new tab']];
  }
  const out = [[['↑', '↓'], 'move'], [['↵'], 'open'], [mac ? ['⌘', '⇧', 'J'] : ['Ctrl', '⇧', 'J'], 'details']];
  if (tab !== 'inbox') out.push([['1', '–', '3'], 'views']);
  return out;
}

/* The two parts as the kit takes them. `fc` is the FocusContext (or a stand-in): its render, title and key runner. */
function partSpecs(fc) {
  const keys = (which) => Object.fromEntries(ACTION_LETTERS.map((k) => [k, () => fc.runKey(which, k)]));
  return [
    {
      id: PART_FOCUS, label: 'Selected', views: [VIEW_FOCUS], order: 10, api: 1,
      label2: (ctx) => (fc.isMapOf && fc.isMapOf(ctx) ? 'Selected on the Map' : 'Selected in Focus'),
      title: (ctx) => fc.titleOf(ctx),
      render: (el, ctx) => fc.render(el, ctx, PART_FOCUS),
      keys: keys(PART_FOCUS),
    },
    {
      id: PART_INBOX, label: 'Selected', views: [VIEW_INBOX], order: 10, api: 1,
      label2: () => 'Selected in Inbox',
      title: (ctx) => fc.titleOf(ctx),
      render: (el, ctx) => fc.render(el, ctx, PART_INBOX),
      keys: keys(PART_INBOX),
    },
  ];
}

/* ---- drawing (plain DOM, so the gates' fake DOM draws it too) ---- */

function mk(parent, tag, cls, text) {
  const e = parent.ownerDocument.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined && text !== null) e.textContent = text;
  parent.appendChild(e);
  return e;
}

function icon(el, id) {
  if (typeof obsidian.setIcon === 'function') { try { obsidian.setIcon(el, id); } catch (e) { /* no icon */ } }
}

function kbd(parent, text) {
  const k = mk(parent, 'kbd', 'ik-key ik-key--bare ifocus-cx-key', text);
  k.setAttribute('aria-hidden', 'true');
  return k;
}

/* A row the kit's tree walks, made by hand (a property, the add field): role treeitem, keys through `icor-daily:key`. */
function handRow(parent, cls, id, keys) {
  const r = mk(parent, 'div', cls);
  r.setAttribute('role', 'treeitem');
  r.setAttribute('aria-level', '2');
  r.tabIndex = -1;
  r.dataset.rowId = id;
  r.addEventListener('icor-daily:key', (ev) => {
    const k = ev.detail && ev.detail.key;
    const fn = k && keys[k];
    if (fn) { ev.preventDefault(); fn(); }
  });
  return r;
}

/* Draw one subject into the part's tree. `host` draws type badges (the view); `o`: { adding, onAdd(sub, words),
   onAddStart(sub), onAddCancel(sub) }. Returns the add field when it is drawn. Synchronous: only the last line comes
   later, into its box. */
function drawSubject(tree, sub, host, o = {}) {
  const doc = tree.ownerDocument;
  const keysOf = {};
  /* 3.0.2: a picker on a property (Status, Due, Project …) opens beside that property's row, from its key too */
  const propRows = {};
  /* in Context, T opens the field here (the view's own T brings Context to the front first) */
  const runOf = (a) => (a.id === 'next' && o.onAddStart ? () => o.onAddStart(sub) : () => a.run(a.prop ? propRows[a.id] || null : undefined));
  for (const a of sub.actions || []) { const l = letterOf(a); if (l && !keysOf[l]) keysOf[l] = runOf(a); }

  const head = mk(tree, 'div', 'ifocus-cx-head');
  const kind = mk(head, 'div', 'ifocus-cx-kind');
  if (sub.type !== undefined && host && host.badge) host.badge(kind, sub.type, 20, null, sub.path);
  else if (sub.icon) { const i = mk(kind, 'span', 'ifocus-cx-icon'); i.setAttribute('aria-hidden', 'true'); icon(i, sub.icon); }
  mk(kind, 'span', 'ifocus-cx-kindline', sub.kindLine || '');
  mk(head, 'h2', 'ifocus-cx-title' + (sub.quote ? ' is-quote' : ''), sub.title);
  if (sub.why) mk(head, 'div', 'ifocus-cx-why', sub.why);

  if (sub.props && sub.props.length) {
    const props = mk(tree, 'div', 'ik-props ifocus-cx-props');
    /* one list: the checker and screen readers read the touching rows as its items (an action row stays a treeitem) */
    props.setAttribute('role', 'list');
    for (const p of sub.props) {
      const act = propAction(sub, p);
      const row = act
        ? handRow(props, 'ik-prop ifocus-cx-prop is-action', `prop:${p.k}`, Object.assign({}, keysOf, { enter: () => act.run(propRows[act.id] || null) }))
        : mk(props, 'div', 'ik-prop ifocus-cx-prop');
      if (!act) row.setAttribute('role', 'listitem');
      if (act) {
        propRows[act.id] = row;
        /* 3.0.2: the key sits on the row already (its cap), so the foot says the action once: "↵ due date · esc back" */
        row.dataset.hints = `↵:${act.short || 'set'};esc:back`;
        row.addEventListener('click', () => act.run(row));
        /* 3.0.2: says it can be changed (a screen reader hears "Due, Overdue · Sat, button") */
        row.setAttribute('aria-roledescription', 'button');
      }
      mk(row, 'span', 'ik-prop__k', p.k);
      const v = mk(row, 'span', 'ik-prop__v' + (p.empty ? ' is-empty' : '') + (p.num ? ' is-num' : '') + (p.late ? ' is-late' : ''));
      if (p.status) {
        const st = mk(v, 'span', 'ifocus-cx-st is-' + kitStateOf(p.status));
        /* 2.12.0: an open task's circle in the task type's colour (the schema's, through the kit); done stays the tick */
        if (p.ink && kitStateOf(p.status) === 'open') { st.classList.add('is-task'); st.style.setProperty('--ifocus-task-ink', p.ink); }
        IcorKit.kitStatus(st, kitStateOf(p.status));
      }
      if (p.type !== undefined && !p.empty && host && host.badge) host.badge(v, p.type, 20, null, p.path);
      if (p.bars && host && host.bars) host.bars(v, p.bars);
      else if (p.boxes) dayBoxes(v, p.boxes);
      else mk(v, 'span', 'ifocus-cx-text', p.v);
      if (act && act.key) kbd(v, act.key);
    }
  }

  /* 2.10.0: more facts under a quiet label ("What took your attention" on the Map) */
  for (const sec of sub.sections || []) {
    if (!sec.rows || !sec.rows.length) continue;
    mk(tree, 'div', 'ifocus-cx-sec', sec.title);
    const list = mk(tree, 'div', 'ik-props ifocus-cx-props');
    list.setAttribute('role', 'list');
    for (const r of sec.rows) {
      const row = mk(list, 'div', 'ik-prop ifocus-cx-prop');
      row.setAttribute('role', 'listitem');
      mk(row, 'span', 'ik-prop__k', r.k);
      const v = mk(row, 'span', 'ik-prop__v' + (r.num ? ' is-num' : ''));
      mk(v, 'span', 'ifocus-cx-text', r.v);
    }
  }

  if (sub.peek) {
    const peek = mk(tree, 'div', 'ifocus-cx-quote');
    peek.hidden = true;
    Promise.resolve(typeof sub.peek === 'function' ? sub.peek() : sub.peek).then((text) => {
      if (!text || !peek.isConnected) return;
      peek.textContent = text;
      peek.hidden = false;
    }, () => {});
  }

  const acts = doActions(sub);
  let field = null;
  if (acts.length) {
    mk(tree, 'div', 'ifocus-cx-sec', sub.doTitle || 'Do');
    const list = mk(tree, 'div', 'ifocus-cx-acts');
    list.setAttribute('role', 'group');
    acts.forEach((a, i) => {
      if (a.id === 'next' && o.adding === sub.id) { field = addField(list, sub, a, keysOf, o); return; }
      const run = runOf(a);
      const keys = Object.assign({}, keysOf);
      const l = letterOf(a);
      if (l) keys[l] = run;
      const hint = a.key === '↵' ? `↵:${a.short || 'open'}` : `↵:${a.short || 'do it'}${a.key ? `;${a.key}:${a.short || 'do it'}` : ''}`;
      const r = IcorKit.kitRow(list, {
        id: `do:${a.id || a.label}`, title: a.label, kind: 'action', glyph: { icon: a.icon || 'arrow-right' },
        onOpen: () => run(), keys, hints: `${hint};esc:back`, decision: i === 0,
      });
      r.classList.add('ifocus-cx-act');
      if (a.ai) r.classList.add('is-ai');
      if (a.key) kbd(r, a.key);
    });
  }
  void doc;
  return field;
}

/* The last 7 days as seven small boxes, oldest first, a weekday under each: a dot for a day of your own, the
   sparkle for a day with the AI (2.10.0, the Map in Context). */
function dayBoxes(parent, boxes) {
  const strip = mk(parent, 'span', 'ifocus-cx-days');
  strip.setAttribute('aria-label', `${boxes.filter(Boolean).length} of the last 7 days`);
  strip.setAttribute('role', 'img');
  const now = new Date();
  const names = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  boxes.forEach((b, i) => {
    const day = mk(strip, 'span', 'ifocus-cx-day');
    const box = mk(day, 'span', 'ifocus-cx-daybox' + (b ? ' is-on' : ''));
    if (b === 'ai') { const a = mk(box, 'span', 'ifocus-cx-dayai'); icon(a, 'sparkle'); }
    else if (b) mk(box, 'span', 'ifocus-cx-daydot');
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (boxes.length - 1 - i));
    mk(day, 'span', 'ifocus-cx-dayname', names[d.getDay()]);
  });
  return strip;
}

/* "Add a next task" as a field: type it, Enter adds it, Esc or leaving it empty puts the row back. */
function addField(list, sub, a, keysOf, o) {
  const row = handRow(list, 'ids-row ids-row--action ifocus-cx-act ifocus-cx-add', 'do:next', {});
  row.dataset.decision = 'true';
  row.dataset.hints = '↵:add;esc:cancel';
  const gi = mk(row, 'span', 'ids-gi');
  gi.setAttribute('aria-hidden', 'true');
  icon(gi, a.icon || 'plus');
  const input = mk(row, 'input', 'ifocus-cx-input');
  input.type = 'text';
  input.setAttribute('placeholder', 'The next task, then Enter');
  input.setAttribute('aria-label', `Add a next task to ${sub.title}`);
  kbd(row, '↵');
  let done = false;
  const finish = (fn) => { if (done) return; done = true; fn(); };
  input.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' && !ev.isComposing) {
      ev.preventDefault();
      ev.stopPropagation();
      const words = String(input.value || '').trim();
      if (!words) return;
      finish(() => o.onAdd && o.onAdd(sub, words, row));
    } else if (ev.key === 'Escape') {
      ev.preventDefault();
      ev.stopPropagation();
      finish(() => o.onAddCancel && o.onAddCancel(sub, true));
    }
  });
  input.addEventListener('blur', () => {
    if (String(input.value || '').trim()) return;
    const w = row.ownerDocument.defaultView;
    const later = (fn) => (w && w.setTimeout ? w.setTimeout(fn, 0) : setTimeout(fn, 0));
    later(() => { if (row.isConnected && row.ownerDocument.activeElement !== input) finish(() => o.onAddCancel && o.onAddCancel(sub, false)); });
  });
  /* the kit lands its focus on the row (⌘⇧J, T from the view): the field takes it, once (Esc in the field gives the focus
     back to the row, and it stays there) */
  let handed = false;
  row.addEventListener('focusin', (ev) => { if (ev.target === row && !handed) { handed = true; input.focus(); } });
  input.addEventListener('focus', () => { handed = true; });
  void keysOf;
  return input;
}

/* The property row of Context for a picker opened by its key (3.0.2), or null. */
function propRowIn(k) {
  const doc = globalThis.document;
  if (!doc || !doc.querySelector) return null;
  const want = `prop:${k}`;
  for (const r of doc.querySelectorAll('.icor-context [data-row-id]')) { if (r.dataset.rowId === want) return r; }
  return null;
}

/* ---- the plugin's side ---- */

class FocusContext {
  constructor(plugin) {
    this.plugin = plugin;
    this.handles = {};
    this.adding = null;
  }

  start() {
    const plugin = this.plugin;
    /* Focus hosts Context only when no other copy does (Objects first): the kit decides */
    if (typeof IcorKit.contextHost === 'function') IcorKit.contextHost(plugin);
    for (const spec of partSpecs(this)) this.handles[spec.id] = IcorKit.contextPart(plugin, spec);
  }

  partOf(view) {
    return view && typeof view.getViewType === 'function' && view.getViewType() === VIEW_INBOX ? PART_INBOX : PART_FOCUS;
  }

  handleOf(view) { return this.handles[this.partOf(view)] || null; }

  /* The Focus view a part is drawn for (the main leaf's), or null. */
  viewOf(ctx) {
    const v = ctx && ctx.view;
    return v && typeof v.currentSubject === 'function' ? v : null;
  }

  /* Whether a part is drawn for the Map (its label then says "Selected on the Map"). */
  isMapOf(ctx) {
    const v = this.viewOf(ctx);
    return !!(v && v.tab === 'map');
  }

  titleOf(ctx) {
    const v = this.viewOf(ctx);
    const sub = v ? v.currentSubject() : null;
    return sub ? sub.title : '';
  }

  isMobile() { return !!(obsidian.Platform && obsidian.Platform.isMobile); }

  /* The view selected something: show it in Context, open the item's page, or only redraw (selectionDecision). */
  selected(view, sub, how) {
    /* a redraw while the person types a next task keeps the field (and what is in it) as it is */
    if (how === 'settle' && this.adding && sub && sub.id === this.adding) return { act: 'keep' };
    if (this.adding && (!sub || sub.id !== this.adding)) this.adding = null;
    const h = this.handleOf(view);
    const d = selectionDecision({ how, mobile: this.isMobile(), hasPage: !!(sub && sub.path) });
    if (d.act === 'page') {
      const first = (sub.actions || []).find((a) => a.key === '↵') || (sub.actions || [])[0];
      if (first) first.run();
      return d;
    }
    if (!h) return d;
    if (d.act === 'show' && sub) h.show({ open: d.open, title: sub.title, noPage: d.noPage });
    else h.refresh();
    return d;
  }

  /* A letter in Context on no row that takes it: the selected item's action with that key. */
  runKey(part, k) {
    const v = this.currentView(part);
    const sub = v ? v.currentSubject() : null;
    const a = sub ? (sub.actions || []).find((x) => letterOf(x) === k) : null;
    if (!a) return false;
    if (a.id === 'next') this.startAdd(v, sub, true);
    else if (a.prop) a.run(propRowIn(a.prop));
    else a.run();
    return true;
  }

  currentView(part) {
    const ws = this.plugin.app.workspace;
    const type = part === PART_INBOX ? VIEW_INBOX : VIEW_FOCUS;
    const leaf = (ws.getMostRecentLeaf && ws.getMostRecentLeaf(ws.rootSplit)) || ws.activeLeaf;
    if (leaf && leaf.view && typeof leaf.view.getViewType === 'function' && leaf.view.getViewType() === type) return leaf.view;
    const any = (ws.getLeavesOfType(type) || [])[0];
    return any ? any.view : null;
  }

  /* T: the "Add a next task" row becomes a field in Context. From the view (T there), Context comes to the front and
     takes the focus, so the person can type at once; Esc in the field goes back. */
  startAdd(view, sub, inContext) {
    if (!sub) return;
    this.adding = sub.id;
    const h = this.handleOf(view);
    if (!h) return;
    if (inContext) { h.refresh(); this.focusField(); return; }
    h.show({ open: true, title: sub.title });
    if (typeof IcorKit.contextEnter === 'function') IcorKit.contextEnter();
  }

  focusField() {
    const doc = globalThis.document;
    const f = doc && doc.querySelector ? doc.querySelector('.icor-context .ifocus-cx-input') : null;
    if (f && f.focus) f.focus();
  }

  cancelAdd(view, sub, refocus) {
    if (this.adding !== (sub && sub.id)) return;
    this.adding = null;
    const h = this.handleOf(view);
    if (h) h.refresh();
    if (refocus) {
      const doc = globalThis.document;
      const r = doc && doc.querySelector ? doc.querySelector('.icor-context [data-row-id="do:next"]') : null;
      if (r && r.focus) r.focus();
    }
  }

  async add(view, sub, words, near) {
    this.adding = null;
    const res = await this.plugin.addNextTask(sub.path, words);
    if (res && IcorKit.kitToast) IcorKit.kitToast(near, `Added “${words}” to ${sub.title}.`);
    const h = this.handleOf(view);
    if (h) h.refresh();
    return res;
  }

  /* The part's drawing: the main view's selected item, or a calm line. */
  render(el, ctx, part) {
    const view = this.viewOf(ctx);
    const sub = view ? view.currentSubject() : null;
    if (!sub) {
      IcorKit.kitNote(el, part === PART_INBOX ? 'Nothing waits in your Inbox. What lands there shows here when you select it.' : 'Select a row in Focus to see what it needs and what you can do.');
      return;
    }
    drawSubject(el, sub, view, {
      adding: this.adding,
      onAddStart: (s) => this.startAdd(view, s, true),
      onAdd: (s, words, near) => this.add(view, s, words, near),
      onAddCancel: (s, refocus) => this.cancelAdd(view, s, refocus),
    });
  }
}

module.exports = { FocusContext, partSpecs, selectionDecision, kitStateOf, doActions, propAction, letterOf, footKeys, drawSubject, PART_FOCUS, PART_INBOX, VIEW_FOCUS, VIEW_INBOX };
};

/* ===== src/core.js ===== */
__focusModules["core"] = function (module, exports, require) {
/* THE CORE PLUGINS FOCUS NEEDS, SAID IN PLAIN WORDS (2.2.0, R3-15).
 *
 * Focus is at its best with ICOR Planner, ICOR Journal and ICOR Objects (the
 * Focus plan: "When a core plugin is missing, Focus says which one, in plain
 * words, with a button to turn it on"). Without one, Today still opens, and
 * a quiet line at its top says which plugin is off and what that hides:
 * "ICOR Planner is off, so your day, your Weekly Goals and your events aren't shown."
 * Its button acts ONLY when the member clicks it: "Turn it on" (installed
 * but off), "Reload it" (turned on but not loaded) or "Open community
 * plugins" (not installed). Nothing is turned on by itself. A plugin is
 * there when it is loaded, not when it is merely listed as enabled. */


const Suite = require('./suite');

const CORE = [
  { key: 'planner', name: 'ICOR Planner', hides: "your day, your Weekly Goals and your events aren't shown" },
  { key: 'journal', name: 'ICOR Journal', hides: 'your journal entries and streak aren\'t shown' },
  { key: 'objects', name: 'ICOR Objects', hides: '"Process by hand" can\'t open a note\'s connections' },
];

/* The line for one missing core plugin. Pure.
 * `state`: 'off' (installed, not turned on), 'unloaded' (turned on but not
 * loaded: mid-reload, or it failed to load) or 'missing' (not installed). */
function coreLine(spec, state) {
  if (state === 'unloaded') return { text: `${spec.name} didn't load, so ${spec.hides}.`, button: 'Reload it', action: 'reload' };
  if (state === 'missing') return { text: `${spec.name} isn't installed, so ${spec.hides}.`, button: 'Open community plugins', action: 'settings' };
  return { text: `${spec.name} is off, so ${spec.hides}.`, button: 'Turn it on', action: 'enable' };
}

/* Which core plugins are missing, each with its line: [{ key, id, name, state, text, button, action }].
 * A plugin counts as there only when it is LOADED (app.plugins.plugins[id]),
 * not merely listed as enabled: one that is turned on but did not load is
 * named too (2.2.1, R3-18). `without` (the qualification's stand-in for
 * "off") counts as off but offers no button for a plugin that is loaded. */
function missingCore(app, without) {
  const plugins = (app && app.plugins) || {};
  const manifests = plugins.manifests || {};
  const loaded = plugins.plugins || {};
  const enabled = plugins.enabledPlugins && typeof plugins.enabledPlugins.has === 'function' ? plugins.enabledPlugins : null;
  const out = [];
  for (const spec of CORE) {
    const id = Suite.IDS[spec.key];
    const isLoaded = !!loaded[id];
    const simulatedOff = !!(without && without.has(id));
    if (isLoaded && !simulatedOff) continue;
    const state = isLoaded || (enabled && enabled.has(id)) ? 'unloaded' : manifests[id] ? 'off' : 'missing';
    const line = coreLine(spec, isLoaded ? 'off' : state);
    out.push(Object.assign({ key: spec.key, id, name: spec.name, state: isLoaded ? 'loaded' : state }, line, isLoaded ? { button: null, action: null } : {}));
  }
  return out;
}

/* Turn a core plugin on, after the member clicked "Turn it on". Returns true when it is loaded. */
async function enableCore(app, id) {
  const plugins = app && app.plugins;
  if (!plugins || typeof plugins.enablePluginAndSave !== 'function') return false;
  try {
    await plugins.enablePluginAndSave(id);
    return !!(plugins.plugins && plugins.plugins[id]);
  } catch (e) {
    console.warn(`ICOR Focus: could not turn on ${id}`, e);
    return false;
  }
}

/* Load a core plugin that is turned on but did not load, after the member clicked "Reload it".
 * Its saved on/off setting is left as it is. Returns true when it is loaded. */
async function reloadCore(app, id) {
  const plugins = app && app.plugins;
  if (!plugins || typeof plugins.enablePlugin !== 'function') return false;
  try {
    if (typeof plugins.disablePlugin === 'function') await plugins.disablePlugin(id);
    await plugins.enablePlugin(id);
    return !!(plugins.plugins && plugins.plugins[id]);
  } catch (e) {
    console.warn(`ICOR Focus: could not reload ${id}`, e);
    return false;
  }
}

/* Settings → Community plugins. */
function openCommunityPlugins(app) {
  const s = app && app.setting;
  if (!s || typeof s.open !== 'function') return false;
  s.open();
  if (typeof s.openTabById === 'function') s.openTabById('community-plugins');
  return true;
}

module.exports = { CORE, coreLine, missingCore, enableCore, reloadCore, openCommunityPlugins };
};

/* ===== src/dates.js ===== */
__focusModules["dates"] = function (module, exports, require) {
/* Days, as the member has them: local, never Greenwich's. */


function dayKeyOf(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}

function todayKey(now) { return dayKeyOf(now || new Date()); }

/* Whole local days between a day key and now. 0 = today. -1 = future/invalid. */
function dayIndexOf(key, now) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(key || ''));
  if (!m) return -1;
  const then = new Date(+m[1], +m[2] - 1, +m[3]);
  const ref = now || new Date();
  const today = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate());
  const diff = Math.round((today - then) / 86400000);
  return diff < 0 ? -1 : diff;
}

function dayIndexOfMtime(mtime, now) {
  return dayIndexOf(dayKeyOf(new Date(mtime)), now);
}

/* The day key `dayIdx` whole local days before now. 0 gives today. */
function dayKeyAgo(dayIdx, now) {
  const ref = now || new Date();
  return dayKeyOf(new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() - dayIdx));
}

/* The day key `n` days after `key`. */
function addDaysKey(key, n) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(key || ''));
  if (!m) return key;
  return dayKeyOf(new Date(+m[1], +m[2] - 1, +m[3] + n));
}

/* Monday of the week `now` is in, as a day key. */
function weekStartKey(now) {
  const ref = now || new Date();
  const back = (ref.getDay() + 6) % 7;
  return dayKeyOf(new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() - back));
}

/* "today", "yesterday", "3 days ago". */
function agoText(dayIdx) {
  if (dayIdx <= 0) return 'today';
  if (dayIdx === 1) return 'yesterday';
  return `${dayIdx} days ago`;
}

/* "Tuesday 2 December". */
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function longDate(now) {
  const d = now || new Date();
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

/* "14:30" from an ISO time, or null. */
function clockOf(iso) {
  const m = /T(\d{2}):(\d{2})/.exec(String(iso || ''));
  return m ? `${m[1]}:${m[2]}` : null;
}

/* "1 h 05 min", "45 min", "2 h". */
function minutesText(min) {
  const n = Math.max(0, Math.round(Number(min) || 0));
  const h = Math.floor(n / 60), m = n % 60;
  if (!h) return `${m} min`;
  if (!m) return `${h} h`;
  return `${h} h ${String(m).padStart(2, '0')} min`;
}

const DAILY_NOTE_RE = /^\d{4}-\d{2}-\d{2}$/;

module.exports = {
  dayKeyOf, todayKey, dayIndexOf, dayIndexOfMtime, dayKeyAgo, addDaysKey, weekStartKey, agoText, longDate, clockOf,
  minutesText, DAILY_NOTE_RE,
};
};

/* ===== src/gather.js ===== */
__focusModules["gather"] = function (module, exports, require) {
/* WHAT TODAY SHOWS, GATHERED (2.0.0).
 *
 * Everything the Today view needs, read once per refresh: from the files and
 * their `type` properties first, and from the other plugins' APIs when they
 * are there (the Planner's today, events and projects; the Journal's entries
 * and streak; ICOR Agents' door in). Each part is null when its source is
 * missing, and its card is then not shown. No rendering here. */


/* global IcorKit: the ICOR kit, at the top of main.js */
const S = require('./schema');
const D = require('./dates');
const N = require('./needs');
const Intake = require('./intake');
const A = require('./attention');
const W = require('./who');
const { makeLifeIndex, linkTextsOf } = require('./life');
const { call, callAsync } = require('./suite');
const Words = require('./words');

/* One pass over the vault: every note with its type and properties, by type. */
function vaultIndex(app, schema, excluded) {
  const byType = new Map();
  const fm = new Map();
  for (const f of app.vault.getMarkdownFiles()) {
    if (excluded && excluded(f.path)) continue;
    const front = A.frontmatterOf(app, f) || {};
    fm.set(f.path, { file: f, front });
    const t = S.typeOfNote(front);
    for (const k of S.lineageOf(schema, t)) {
      if (!byType.has(k)) byType.set(k, []);
      byType.get(k).push(f);
    }
  }
  const frontOf = (p) => (fm.get(p) ? fm.get(p).front : null);
  const typeOf = (p) => S.typeOfNote(frontOf(p));
  const resolve = A.resolverOf(app);
  const life = makeLifeIndex({ schema, typeOf, frontmatter: frontOf, resolve: (t, src) => { const p = resolve(t, src, false); return p && fm.has(p) ? p : null; } });
  return { byType, frontOf, typeOf, life, of: (type) => byType.get(type) || [], resolve, memo: new Map() };
}

const nameOf = (path) => String(path || '').replace(/\.md$/, '').split('/').pop();

/* The projects, with their tasks: the Planner's when it answers, else the files'. `asked` (2.16.0, ICOR-83): what the
   Planner's projects({ status: 'all' }) already answered in this draw (the caller asks once and hands it on);
   undefined asks here. */
function gatherProjects(app, idx, planner, today, asked) {
  const fromPlanner = asked !== undefined ? asked : call(planner, 'projects', { status: 'all' });
  if (Array.isArray(fromPlanner)) {
    return { source: 'planner', projects: fromPlanner.map((p) => Object.assign({}, p, { title: p.title || nameOf(p.path) })) };
  }
  const projects = idx.of(S.T.project).map((f) => ({ path: f.path, title: f.basename, frontmatter: idx.frontOf(f.path), mtime: f.stat && f.stat.mtime }));
  const tasks = idx.of(S.T.task).map((f) => ({ path: f.path, frontmatter: idx.frontOf(f.path), mtime: f.stat && f.stat.mtime, project: idx.life.projectOfTask(f.path) }));
  const resolveGoal = (raw, src) => {
    for (const t of linkTextsOf(raw)) { const p = idx.resolve(t, src, false); if (p) return p; return t; }
    return null;
  };
  return { source: 'files', projects: N.projectsFromFiles({ projects, tasks, today, resolveGoal }) };
}

/* The day that makes a task late (3.0.2): the earliest of its due and planned days that has passed, else the one it
   has. A task planned last Thursday and due tomorrow is late since Thursday. Pure. */
function lateDayOf(due, planned, today) {
  const past = [due, planned].filter((d) => typeof d === 'string' && d && (!today || d < today)).sort();
  return past[0] || due || planned || null;
}

/* Overdue tasks that belong to no project, from the files, each with the day it was due (2.5.0). Kept on the index for
   the day (2.16.0): the index is made again whenever a note's properties change. */
function looseOverdue(idx, today) {
  if (idx.memo && idx.memo.has('loose\n' + today)) return idx.memo.get('loose\n' + today).slice();
  const out = [];
  for (const f of idx.of(S.T.task)) {
    const st = S.taskStateOf(idx.frontOf(f.path), today);
    if (!st.overdue || idx.life.projectOfTask(f.path)) continue;
    out.push({ path: f.path, title: st.title || f.basename, due: st.due, plannedDay: st.plannedDay, lateDay: lateDayOf(st.due, st.plannedDay, today) });
  }
  out.sort((a, b) => String(a.lateDay || '').localeCompare(String(b.lateDay || '')));
  if (idx.memo) idx.memo.set('loose\n' + today, out.slice());
  return out;
}

/* Today's Inbox row (2.14.2, validation weeks 2 and 3, M1): the Inbox number from the same gatherer as the Inbox view
 * and the App navigation (plugin.inboxPage, counted by Intake.countsOf), plus what Today's actions need: the daily
 * notes of this week (to open, to hand the AI) and the files waiting. `page`: what inboxPage() gave, or null (no
 * Inbox known: everything 0). */
function gatherInbox(app, page, now, daily) {
  const c = Intake.countsOf(page);
  const weekStart = D.weekStartKey(now);
  const today = D.todayKey(now);
  const inWeek = (f) => D.DAILY_NOTE_RE.test(f.basename) && f.basename >= weekStart && f.basename <= today && (!daily || f.path.startsWith(daily + '/'));
  /* 2.16.0 (ICOR-83): this week's daily notes from the live index (the page's), not a pass over the vault */
  const inRange = page && typeof page.dailyInRange === 'function' ? page.dailyInRange(weekStart, today) : null;
  const dailyFiles = Array.isArray(inRange) ? inRange.filter(inWeek) : app.vault.getMarkdownFiles().filter(inWeek);
  const waiting = [];
  for (const g of (page && page.groups) || []) for (const it of g.items || []) waiting.push(it);
  const oldest = waiting.map((it) => it.time).filter((t) => Number.isFinite(t) && t > 0);
  return Object.assign(c, {
    /* the old names, the same numbers: what is open is the Inbox number */
    open: c.total,
    /* 2.5.0: how old the oldest thing waiting in the Inbox is, in days (Today's Inbox row) */
    oldestDays: oldest.length ? D.dayIndexOfMtime(Math.min(...oldest), now) : null,
    dailyNotes: dailyFiles.map((f) => f.path).sort(),
    todayNote: (dailyFiles.find((f) => f.basename === today) || {}).path || null,
    folders: page && page.inbox ? [page.inbox] : [],
    openItems: waiting.map((it) => it.path).slice(0, 20),
  });
}

/* The sources not read yet (`consumed` not set), newest first: [{ path, time, age, kind }]. Never a file of the
 * system's (2.14.2, validation weeks 2 and 3, m2: _System's templates, the AI's folder): the Inbox view, Today, the
 * navigation and the daily side all count these. */
function unreadSources(app, schema, now = new Date(), files = null) {
  const out = [];
  /* 2.16.0 (ICOR-83): `files`, the notes of type source from the live index; else every note */
  for (const f of files || app.vault.getMarkdownFiles()) {
    if (S.isSystemPath(f.path, schema)) continue;
    const fm = A.frontmatterOf(app, f);
    if (!fm || !S.isKindOf(schema, S.typeOfNote(fm), S.T.source)) continue;
    const c = fm.consumed;
    if (c === true || (typeof c === 'string' && c.trim() && !/^(false|no|0)$/i.test(c.trim()))) continue;
    const t = f.stat ? (f.stat.ctime || f.stat.mtime) : 0;
    const kind = typeof fm.source_type === 'string' ? fm.source_type : (typeof fm.kind === 'string' ? fm.kind : (typeof fm.format === 'string' ? fm.format : null));
    out.push({ path: f.path, time: t, age: Intake.ageDays(t, now), kind: kind ? kind.charAt(0).toUpperCase() + kind.slice(1) : null });
  }
  return out.sort((a, b) => (b.time - a.time) || (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
}

/* My Life: each Key Element with its goals, the goals' projects and habits. */
function gatherLife(idx, schema, projects) {
  const statusOf = new Map(projects.map((p) => [p.path, p.status]));
  const kes = idx.of(S.T.keyElement).map((f) => ({ path: f.path, name: Words.bareName(f.basename), goals: [] }));
  const byKe = new Map(kes.map((k) => [k.path, k]));
  const loose = { path: null, name: 'Not in a Key Element yet', goals: [] };
  const goals = idx.of(S.T.goal).map((f) => {
    const front = idx.frontOf(f.path) || {};
    return { path: f.path, name: Words.bareName(f.basename), achieved: String(front.status || '').toLowerCase() === 'achieved', projects: [], habits: [] };
  });
  const byGoal = new Map(goals.map((g) => [g.path, g]));
  for (const f of idx.of(S.T.project)) {
    const status = statusOf.get(f.path) || S.projectStatusOf(idx.frontOf(f.path));
    if (status !== S.PROJECT_STATUS.active && status !== S.PROJECT_STATUS.draft) continue;
    const g = idx.life.lifeOf(f.path).goals.find((p) => byGoal.has(p));
    if (g) byGoal.get(g).projects.push({ path: f.path, name: Words.bareName(f.basename), status });
  }
  for (const f of idx.of(S.T.habit)) {
    const st = String((idx.frontOf(f.path) || {}).status || 'active').toLowerCase();
    if (st && !['active', 'started', ''].includes(st)) continue;
    const g = idx.life.lifeOf(f.path).goals.find((p) => byGoal.has(p));
    if (g) byGoal.get(g).habits.push({ path: f.path, name: Words.bareName(f.basename) });
  }
  for (const g of goals) {
    const ke = idx.life.lifeOf(g.path).keyElements.find((p) => byKe.has(p));
    (ke ? byKe.get(ke) : loose).goals.push(g);
  }
  const out = kes.slice();
  if (loose.goals.length) out.push(loose);
  return out;
}

/* DRIFTING (2.10.0, ICOR-59): the goals, projects and habits under a Key Element that nothing touched in the range,
 * for the circular Map's outer rings, each placed by its own last touch (`dayOf(path)`: days since the note last
 * changed, or null). `areas` as gatherLife gives them; `have` the paths the attention model already holds. An item
 * whose note changed inside the range is not drifting (it had no score for another reason: a bulk write, a setting).
 * They never count in a share and never go into attention.json. `minDay` (2.14.5): with a span that ended before
 * today, a change after its last day does not count as touched in it. Returns [{ path, name, type, day, keyElement, goal,
 * drift: true }], in the areas' order. Pure. */
function driftItems(areas, have, dayOf, range, minDay = 0) {
  const out = [];
  const seen = new Set();
  const add = (path, name, type, ke, goal) => {
    if (!path || seen.has(path) || (have && have.has(path))) return;
    seen.add(path);
    const d = dayOf ? dayOf(path) : null;
    if (d != null && d <= range && d >= minDay) return;
    out.push({ path, name, type, day: d == null ? null : d, keyElement: ke, goal: goal || null, drift: true });
  };
  for (const a of areas || []) {
    if (!a || !a.path) continue;
    for (const g of a.goals || []) {
      /* an achieved goal is done, and so is what served it */
      if (g.achieved) continue;
      add(g.path, g.name, S.T.goal, a.path, null);
      for (const p of g.projects || []) add(p.path, p.name, S.T.project, a.path, g.path);
      for (const h of g.habits || []) add(h.path, h.name, S.T.habit, a.path, g.path);
    }
  }
  return out;
}

/* The habits on My Life, each with what the Planner knows of it: done today
 * (its today()) and its streak and last day done (its habit(path)). Null
 * without the Planner: the card then names the habits only. */
async function gatherHabits(planner, life, plannerToday, today) {
  if (!planner) return null;
  const doneToday = new Map(((plannerToday && plannerToday.habits) || []).map((h) => [h.path, h.done === true]));
  const paths = [];
  for (const ke of life || []) for (const g of ke.goals) for (const h of g.habits) if (!paths.includes(h.path)) paths.push(h.path);
  for (const p of doneToday.keys()) if (!paths.includes(p)) paths.push(p);
  const out = [];
  for (const path of paths) {
    const h = typeof planner.habit === 'function' ? await callAsync(planner, 'habit', path) : null;
    const last = h && typeof h.last === 'string' ? h.last : null;
    const streak = h && Number.isFinite(Number(h.streak)) ? Math.max(0, Math.round(Number(h.streak))) : null;
    out.push({ path, done: doneToday.get(path) === true || last === today, streak, last });
  }
  return out;
}

/* The Journal's pinned and this week's entries and its streak, or null. */
function gatherJournal(journal, now) {
  if (!journal || typeof journal.entries !== 'function') return null;
  const pinned = call(journal, 'entries', { pinned: true }) || [];
  const week = call(journal, 'entries', { from: D.weekStartKey(now), to: D.todayKey(now) }) || [];
  const streak = call(journal, 'streak') || null;
  return { pinned: pinned.slice(0, 3), week, streak, canWrite: typeof journal.newEntry === 'function' };
}

/* Recent PDF highlights, and handwriting pages not processed yet. */
function gatherHighlights(idx, now) {
  const recent = (f) => {
    const key = String((idx.frontOf(f.path) || {}).created || '').slice(0, 10);
    const day = /^\d{4}-\d{2}-\d{2}$/.test(key) ? D.dayIndexOf(key, now) : (f.stat ? D.dayIndexOfMtime(f.stat.mtime, now) : -1);
    return day >= 0 && day <= 7 ? day : -1;
  };
  const pdf = idx.of(S.T.highlight).map((f) => ({ f, day: recent(f) })).filter((x) => x.day >= 0)
    .sort((a, b) => a.day - b.day).slice(0, 5)
    .map(({ f, day }) => {
      return { path: f.path, name: Words.highlightLabel(idx.frontOf(f.path) || {}, f.basename), day };
    });
  const ink = idx.of(S.T.handwriting).filter((f) => {
    const fm = idx.frontOf(f.path) || {};
    return !(fm.processed === true || (typeof fm.processed === 'string' && /^(true|yes)$/i.test(fm.processed)));
  }).slice(0, 5).map((f) => ({ path: f.path, name: Words.bareName(f.basename) }));
  return { pdf, ink };
}

/* What the AI did this week, from the log and the conversations. */
function gatherAi(aiWork, model) {
  if (!aiWork) return null;
  const week = (aiWork.events || []).filter((e) => e.day <= 7);
  const conversations = week.filter((e) => e.kind === 'conversation').sort((a, b) => a.day - b.day);
  const changes = week.filter((e) => e.kind === 'log');
  const counts = { together: 0, ai: 0 };
  for (const n of (model && model.nodes) || []) if (n.who === W.WHO.together || n.who === W.WHO.ai) counts[n.who] += 1;
  return { conversations: conversations.slice(0, 4), changes: changes.length, counts, any: week.length > 0 };
}

/* The member's lead bot (`type: bot`, `lead: true`): its name for the "with" buttons. `bots` (2.16.0): the notes of type
   bot from the live index, by path; else every note. */
function leadBotName(app, schema, bots = null) {
  for (const f of bots || app.vault.getMarkdownFiles()) {
    const fm = A.frontmatterOf(app, f) || {};
    if (!S.isKindOf(schema, S.typeOfNote(fm), S.T.bot)) continue;
    if (fm.lead === true || fm.lead === 'true') return (typeof fm.name === 'string' && fm.name.trim()) || f.basename;
  }
  return null;
}

/* "1.10.0" >= "1.9.3"? Numbers by part; a pre-release counts as its version. */
function versionAtLeast(v, min) {
  const a = String(v || '').split('-')[0].split('.').map((x) => parseInt(x, 10) || 0);
  const b = String(min).split('.').map((x) => parseInt(x, 10) || 0);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0);
  }
  return true;
}

/* The Planner's first version with Weekly Goals and the Highlight as today's Weekly Goal. */
const PLANNER_WEEKLY_GOALS = '1.10.0';

/* This week's Weekly Goals and today's Highlight from the Planner's today() (2.4.0, ICOR-51), or null when the
   Planner is older than 1.10.0 (it then knew weekly priorities, which Focus no longer shows) or did not answer.
   Goals keep the Planner's order, by day; the Highlight is the Weekly Goal planned on today. Pure. */
function weekGoalsOf(plannerToday, pluginVersion) {
  const t = plannerToday;
  if (!t || typeof t !== 'object' || !Array.isArray(t.weeklyGoals)) return null;
  if (pluginVersion && !versionAtLeast(pluginVersion, PLANNER_WEEKLY_GOALS)) return null;
  const goal = (g) => ({
    path: typeof g.path === 'string' ? g.path : null,
    title: String(g.title || '').trim() || 'Untitled task',
    done: g.done === true,
    plannedDay: typeof g.plannedDay === 'string' ? g.plannedDay : null,
    /* 2.5.0: the note the goal is for (a project or habit), shown beside it on Today */
    project: typeof g.linkedNote === 'string' ? g.linkedNote : null,
  });
  const goals = t.weeklyGoals.filter((g) => g && typeof g === 'object').map(goal);
  const hl = t.highlight && typeof t.highlight === 'object' && (t.highlight.path || t.highlight.title) ? goal(t.highlight) : null;
  const limit = Number.isFinite(t.weeklyGoalLimit) && t.weeklyGoalLimit > 0 ? t.weeklyGoalLimit : 5;
  return { highlight: hl, goals, count: Number.isFinite(t.weeklyGoalCount) ? t.weeklyGoalCount : goals.length, limit };
}

/* Everything for Today. `ctx`: { app, schema, suite, now, model, aiWork, readText, excluded, dailyFolder, inboxPage } */
async function gatherToday(ctx) {
  const { app, schema, suite, now, model } = ctx;
  const today = D.todayKey(now);
  /* 2.16.0 (ICOR-83): the plugin's index for this change (ctx.vaultIndex) and the Planner's projects its compute asked
     for (ctx.plannerProjects), so a draw of Today makes no pass over the vault and asks the Planner once */
  const idx = typeof ctx.vaultIndex === 'function' ? ctx.vaultIndex() : vaultIndex(app, schema, ctx.excluded);
  const planner = suite.planner;
  const plannerToday = planner && planner.today ? await callAsync(planner, 'today') : null;
  const events = planner && planner.events ? (call(planner, 'events', 2) || []) : null;
  const proj = gatherProjects(app, idx, planner, today, ctx.plannerProjects);
  const loose = looseOverdue(idx, today);
  let page = null;
  if (typeof ctx.inboxPage === 'function') { try { page = await ctx.inboxPage(now); } catch (e) { page = null; } }
  const inbox = gatherInbox(app, page, now, ctx.dailyFolder || null);
  const touched = new Map((model && model.nodes || []).map((n) => [n.path, n.lastDay]));
  const needs = N.needsYou({ projects: proj.projects, looseOverdue: loose, inbox: { open: inbox.total }, now, touched, tasksKnown: proj.source === 'planner' });
  const life = gatherLife(idx, schema, proj.projects);
  const out = {
    now,
    today,
    needs,
    overdue: loose,
    touched,
    /* 2.5.0: a note's Key Elements, goals and projects, for the detail pane */
    lifeOf: (p) => idx.life.lifeOf(p),
    line: N.statusLine(needs),
    calm: N.calmStatus({ tasksKnown: proj.source === 'planner', coreMissing: (ctx.core || []).length }),
    planner: planner ? { today: plannerToday, week: weekGoalsOf(plannerToday, planner.pluginVersion), events, hasProjects: typeof planner.projects === 'function' } : null,
    core: ctx.core || [],
    projects: proj,
    inbox,
    life,
    highlights: gatherHighlights(idx, now),
    ai: gatherAi(ctx.aiWork, model),
    lead: typeof ctx.leadName === 'function' ? ctx.leadName() : leadBotName(app, schema),
    chat: suite.chat && typeof suite.chat.openWith === 'function' ? suite.chat : null,
    /* 2.5.0: Today has no ICOR Journey or habit cards any more; their gathering stays for the API's callers */
  };
  /* 2.16.0 (ICOR-83): Today draws no Journal card; the Journal is asked only when something reads `journal` (at 20,000
     notes its entries() took 275 ms of every Today draw) */
  let journal;
  Object.defineProperty(out, 'journal', { enumerable: true, get: () => (journal === undefined ? (journal = gatherJournal(suite.journal, now)) : journal) });
  return out;
}

module.exports = { vaultIndex, gatherProjects, looseOverdue, lateDayOf, gatherInbox, unreadSources, gatherLife, driftItems, gatherHabits, gatherJournal, gatherHighlights, gatherAi, leadBotName, gatherToday, nameOf, weekGoalsOf, versionAtLeast, PLANNER_WEEKLY_GOALS };
};

/* ===== src/glyphs.js ===== */
__focusModules["glyphs"] = function (module, exports, require) {
/* THE STATUS GLYPHS (2.5.0; their own file since 2.9.0; the ICOR kit's since 2.11.0, ICOR-70): INKLINERL's state by
 * shape on Today's rows, drawn by IcorKit.statusGlyph (kit 1.8.0) like every ICOR plugin: open a ring, started the done
 * part drawn over a faint ring, waiting a dashed ring (the kit's paused), done a ring with a drawn tick (green), dropped
 * a ring with one slash. Never a filled disc (rule 21); only done has a colour (rule 22). */


/* Focus's state names and the kit's glyph for each. */
const GLYPHS = { open: 'open', started: 'started', waiting: 'paused', done: 'done', dropped: 'dropped' };

/* A project's status as a glyph: draft and paused wait, active is started, done and dropped as they say. Pure. */
function glyphOfStatus(status) {
  if (status === 'active') return 'started';
  if (status === 'done') return 'done';
  if (status === 'dropped') return 'dropped';
  if (status === 'paused' || status === 'draft') return 'waiting';
  return 'open';
}

/* THE TASK COLOUR ON AN OPEN CIRCLE (2.12.0, 5 Dec 2026: "tasks are not pink yet and I think the checkbox circle
 * could be this color too"): an open task's ring wears the task type's colour, the schema's `planner-item` colour
 * through the kit (IcorKit.typeColor), as a CSS custom property: the theme's shade for its palette key when it has
 * one, the schema's own colour behind it. Never hard-coded; done stays the green tick, the words the text colour. */
const TASK_TYPE = 'planner-item';

/* A kit colour ({ key, hex }) as the CSS value the ring wears; null without one. Pure. */
function inkOf(c) {
  if (!c || typeof c.hex !== 'string' || !c.hex) return null;
  return c.key ? `var(--ik-place-${c.key}, ${c.hex})` : c.hex;
}

/* The task type's ink in this vault, from its schema through the kit; null without a schema or a colour. */
function taskInk(app) {
  try { return inkOf(IcorKit.typeColor(app, TASK_TYPE)); } catch (e) { return null; }
}

/* A status glyph, 14px, its state by shape: the kit's svg in a 16 px slot. `ink`: the task colour an OPEN ring wears
   (--ifocus-task-ink); any other state keeps the kit's state colour. */
function glyph(parent, state, ink) {
  const k = GLYPHS[state] ? state : 'open';
  const el = parent.createSpan('ifocus-glyph is-' + k);
  el.setAttr('aria-hidden', 'true');
  if (ink && k === 'open') { el.classList.add('is-task'); el.style.setProperty('--ifocus-task-ink', ink); }
  const svg = IcorKit.statusGlyph(el, GLYPHS[k]);
  /* 2.13.0: the type's colour on an open task's ring is INKLINERL rule 22's one exception, said by its class */
  if (ink && k === 'open' && svg) { el.classList.add('is-typed'); svg.classList.add('ik-status--typed'); }
  return el;
}

module.exports = { glyph, glyphOfStatus, GLYPHS, TASK_TYPE, inkOf, taskInk };
};

/* ===== src/inbox.js ===== */
__focusModules["inbox"] = function (module, exports, require) {
/* WHAT CAME IN, AND WHAT WAS DONE WITH IT (2.0.0): the Inbox card.
 *
 * Three places hold what is still to process, all read from the files:
 *   - this week's daily notes: a line carried on as process.js says (2.14.2);
 *     every other written line is open. (Today's Inbox number is Intake.countsOf
 *     over plugin.inboxPage() since 2.14.2; this stays for its tests.)
 *   - the Inbox folder: a note marked `processed: true` is done, everything
 *     else there (scans, clips, notes) is open;
 *   - sources: a source with `consumed` set has been read, one without is
 *     still to read.
 * Pure, so the gates can test the counting. */


const { stripFrontmatter } = require('./who');
const P = require('./process');

/* A daily note's written lines: carried on vs still open. Headings, rules,
 * embeds, empty lines and empty list items are not lines of writing. */
function dailyLineCounts(text) {
  let carried = 0, open = 0;
  for (const raw of stripFrontmatter(text).split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (/^#{1,6}\s/.test(line) || /^(-{3,}|\*{3,}|_{3,})$/.test(line) || /^!\[\[/.test(line)) continue;
    const words = line.replace(/^([-*+]|\d+[.)])(\s+|$)(\[[ xX]\](\s+|$))?/, '').trim();
    if (!words) continue;
    /* 2.14.2: process.js's rule (the marks, the embed and the task link of ICOR Objects 1.22); Today counts through
       Intake.countsOf now, this stays for the tests and the API's shape */
    if (P.isCarried(raw)) carried += 1;
    else open += 1;
  }
  return { carried, open };
}

/* Whether an Inbox file is one to count: not a README, not a Base, not hidden. */
function isInboxItem(path) {
  const name = String(path).split('/').pop();
  if (!name || name.startsWith('.')) return false;
  if (/^readme\.md$/i.test(name)) return false;
  if (/\.base$/i.test(name)) return false;
  return true;
}

function truthy(v) {
  if (v === true) return true;
  if (typeof v === 'string') return !!v.trim() && !/^(false|no|0)$/i.test(v.trim());
  return v != null && v !== false && v !== 0;
}

/* The three counts and their sum.
 *   dailyTexts:  this week's daily notes, their text
 *   inboxFiles:  [{ path, frontmatter }] under the Inbox folder
 *   sources:     [{ path, frontmatter }] of every source note */
function inboxStats({ dailyTexts = [], inboxFiles = [], sources = [] } = {}) {
  const daily = { carried: 0, open: 0 };
  for (const t of dailyTexts) { const c = dailyLineCounts(t); daily.carried += c.carried; daily.open += c.open; }
  const inbox = { processed: 0, open: 0 };
  for (const f of inboxFiles) {
    if (!isInboxItem(f.path)) continue;
    if (f.frontmatter && truthy(f.frontmatter.processed)) inbox.processed += 1; else inbox.open += 1;
  }
  const src = { read: 0, unread: 0 };
  for (const s of sources) {
    if (s.frontmatter && truthy(s.frontmatter.consumed)) src.read += 1; else src.unread += 1;
  }
  return {
    daily, inbox, sources: src,
    processed: daily.carried + inbox.processed + src.read,
    open: daily.open + inbox.open + src.unread,
  };
}

module.exports = { dailyLineCounts, isInboxItem, inboxStats };
};

/* ===== src/intake.js ===== */
__focusModules["intake"] = function (module, exports, require) {
/* THE INBOX VIEW AS DATA (2.8.0, ICOR-67): everything waiting to be processed, the ICOR Input stage, in groups.
 *
 * 5 Dec 2026: "clicking 'inbox' jumps to 'home' instead" and "the inbox view needs to be flexible enough to pick
 * up what subfolder is added by the user in the inbox folder". The groups come from the files and folders themselves:
 *
 *   In the Inbox        the loose files directly in the Inbox folder
 *   Handwritten notes   ICOR Handwriting's pages (type handwriting) loose in the Inbox folder, not processed yet
 *   <each subfolder>    every folder directly in the Inbox folder (Scanner Inbox, Email, Voice memos, whatever the
 *                       person adds), named after it, with what is in it at any depth; a deeper folder is a quiet
 *                       sub-head inside its parent's group, never a group of its own
 *   From your daily notes  the lines of yesterday's and older daily notes not carried on yet (process.js's rule, the
 *                       same lines and the same "Nothing to do" as the daily page's To process)
 *   Sources to read     sources not read yet (`consumed` not set)
 *
 * What counts as waiting is ICOR Interface's rule for its Inbox row, kept here word for word (not a README, a Base or
 * a hidden file, not `processed: true`), minus what the person set aside with "Nothing to do" in Focus (kept in
 * Focus's data.json by path, never in the note). `waitingCount` is the files in the Inbox folder and its subfolders.
 * 2.14.2: the Inbox number (countsOf) is everything the view lists, files, daily lines and sources together: the
 * App navigation's Inbox row (navItem('inbox').meta), Today's Inbox row and the view's status line all show it.
 * Pure: no Obsidian, no DOM. */


/* Folders with a known look and their own actions; every other folder is a plain folder group. */
const KNOWN_FOLDERS = [
  { re: /^scanner\s*inbox$|^scans?$/i, kind: 'scans', icon: 'scan-line', empty: 'No scans waiting. Scan a page and it lands here.' },
  { re: /^outer\s*world$/i, kind: 'clips', icon: 'globe', empty: 'No clips waiting.' },
];

/* How many items a group shows before "n more". */
const GROUP_SHOWN = 8;
/* "Nothing to do" marks on files no longer there are let go after this many days. */
const SKIP_KEEP_DAYS = 120;

/* ICOR Interface's rule (navInboxCount): a file that can wait in the Inbox. */
function isWaitingFile(path, processed) {
  const name = String(path || '').split('/').pop();
  if (!name || name.startsWith('.') || /^readme\.md$/i.test(name) || /\.base$/i.test(name)) return false;
  if (processed === true || processed === 'true') return false;
  return true;
}

/* A path relative to the Inbox folder, split: { top: the first folder or null for a loose file, sub: the folders
 * below that one ('' when none) }. */
function placeOf(inbox, path) {
  const rel = String(path).slice(inbox.length + 1).split('/');
  rel.pop();
  if (!rel.length) return { top: null, sub: '' };
  return { top: rel[0], sub: rel.slice(1).join('/') };
}

function knownOf(name) {
  return KNOWN_FOLDERS.find((k) => k.re.test(name)) || null;
}

/* Days between a time (ms) and now, whole local days. */
function ageDays(ms, now) {
  if (!Number.isFinite(ms) || ms <= 0) return null;
  const a = new Date(ms), b = now || new Date();
  const da = new Date(a.getFullYear(), a.getMonth(), a.getDate()).getTime();
  const db = new Date(b.getFullYear(), b.getMonth(), b.getDate()).getTime();
  return Math.max(0, Math.round((db - da) / 86400000));
}

/* "today", "1 day", "5 days". */
function ageText(days) {
  if (days == null) return '';
  if (days === 0) return 'today';
  return days === 1 ? '1 day' : `${days} days`;
}

/* The words for a file's kind, from its extension, when it is no note. */
const EXT_WORDS = { pdf: 'PDF', png: 'Image', jpg: 'Image', jpeg: 'Image', gif: 'Image', webp: 'Image', heic: 'Image', svg: 'Drawing',
  canvas: 'Canvas', base: 'Base', mp3: 'Audio', m4a: 'Audio', wav: 'Audio', ogg: 'Audio', webm: 'Video', mp4: 'Video', mov: 'Video',
  docx: 'Word', xlsx: 'Spreadsheet', csv: 'Spreadsheet', txt: 'Text', eml: 'Email' };
const EXT_ICONS = { PDF: 'file-text', Image: 'image', Drawing: 'pen-line', Canvas: 'layout-dashboard', Audio: 'audio-lines', Video: 'film',
  Word: 'file-text', Spreadsheet: 'sheet', Text: 'file-text', Email: 'mail', Base: 'database' };
function extWord(ext) { return EXT_WORDS[String(ext || '').toLowerCase()] || String(ext || 'File').toUpperCase(); }
function extIcon(ext) { return EXT_ICONS[extWord(ext)] || 'file'; }

/* The set-aside paths: { path: 'YYYY-MM-DD' } (the day it was set aside). */
function isSetAside(skipped, path) { return !!(skipped && Object.prototype.hasOwnProperty.call(skipped, path)); }
function setAside(skipped, path, day) { return Object.assign({}, skipped || {}, { [path]: day }); }
function bringBack(skipped, path) { const out = Object.assign({}, skipped || {}); delete out[path]; return out; }
/* A copy without marks on files that are gone and were set aside long ago. `exists(path)`. */
function pruneSetAside(skipped, exists, today, keep = SKIP_KEEP_DAYS) {
  const out = {};
  const d = new Date(`${today}T00:00:00`);
  d.setDate(d.getDate() - keep);
  const oldest = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  for (const [p, day] of Object.entries(skipped || {})) if (exists(p) || String(day) >= oldest) out[p] = day;
  return out;
}

/* The files waiting in the Inbox, grouped.
 *   inbox:    the Inbox folder's path (the vault's own name for it)
 *   files:    [{ path, ext, ctime, mtime, frontmatter }] every file under the Inbox folder, at any depth
 *   folders:  [path] every folder under the Inbox folder, at any depth (so a new empty folder shows at once)
 *   skipped:  the set-aside paths
 *   now:      a Date
 * → { groups: [{ id, title, folder, kind, icon, empty, items: [{ path, name, ext, kindWord, handwriting, age, sub, time }] }],
 *     waitingCount, setAsideCount } */
function inboxGroups({ inbox, files = [], folders = [], skipped = {}, now = new Date(), isHandwriting = (fm) => !!fm && String(fm.type || '').toLowerCase() === 'handwriting' } = {}) {
  const out = { groups: [], waitingCount: 0, setAsideCount: 0 };
  if (!inbox) return out;
  const loose = { id: 'inbox:loose', title: 'In the Inbox', folder: inbox, kind: 'loose', icon: 'inbox', items: [],
    empty: 'Nothing loose in the Inbox. What you drop here waits for you on this page.' };
  const hand = { id: 'inbox:handwriting', title: 'Handwritten notes', folder: inbox, kind: 'handwriting', icon: 'pen-line', items: [], empty: '' };
  const byTop = new Map();
  const topOf = (name) => {
    if (!byTop.has(name)) {
      const k = knownOf(name);
      byTop.set(name, { id: `inbox:folder:${name}`, title: name, folder: `${inbox}/${name}`, kind: k ? k.kind : 'folder', icon: k ? k.icon : 'folder',
        items: [], subs: new Set(), known: !!k, empty: k ? k.empty : `Nothing waiting in ${name}.` });
    }
    return byTop.get(name);
  };
  /* every folder directly in the Inbox is a group, even before anything lands in it */
  for (const f of folders) {
    const { top, sub } = placeOf(inbox, `${f}/x`);
    if (!top) continue;
    const g = topOf(top);
    if (sub) g.subs.add(sub);
  }
  for (const f of files) {
    if (!String(f.path).startsWith(inbox + '/')) continue;
    const fm = f.frontmatter || null;
    if (!isWaitingFile(f.path, fm ? fm.processed : undefined)) continue;
    if (isSetAside(skipped, f.path)) { out.setAsideCount += 1; continue; }
    out.waitingCount += 1;
    const { top, sub } = placeOf(inbox, f.path);
    const base = String(f.path).split('/').pop();
    const ext = f.ext || (base.includes('.') ? base.split('.').pop() : '');
    const handwriting = ext === 'md' && isHandwriting(fm);
    const time = Number.isFinite(f.ctime) && f.ctime > 0 ? f.ctime : (f.mtime || 0);
    const item = { path: f.path, name: ext === 'md' ? base.replace(/\.md$/, '') : base.replace(/\.[^.]+$/, ''), ext, kindWord: ext === 'md' ? null : extWord(ext),
      handwriting, time, age: ageDays(time, now), sub };
    if (!top) (handwriting ? hand : loose).items.push(item);
    else topOf(top).items.push(item);
  }
  const newestFirst = (a, b) => (b.time - a.time) || a.name.localeCompare(b.name);
  /* inside a folder group: its own files first, then each sub-folder's under its quiet sub-head */
  const inFolder = (a, b) => (a.sub === b.sub ? newestFirst(a, b) : !a.sub ? -1 : !b.sub ? 1 : a.sub.localeCompare(b.sub));
  loose.items.sort(newestFirst);
  hand.items.sort(newestFirst);
  out.groups.push(loose);
  if (hand.items.length) out.groups.push(hand);
  /* the known folders first (Scanner Inbox), then the rest by name; an emptied folder of the person's own goes quiet
     (it disappears), a known one stays with its invitation */
  const tops = [...byTop.values()].sort((a, b) => (b.known - a.known) || a.title.localeCompare(b.title));
  for (const g of tops) {
    g.items.sort(inFolder);
    if (!g.items.length && !g.known) continue;
    g.subs = [...g.subs].sort();
    out.groups.push(g);
  }
  return out;
}

/* Just the number (the App navigation's Inbox row): the same rule as inboxGroups, without building the groups. */
function waitingCount({ inbox, files = [], skipped = {} } = {}) {
  if (!inbox) return 0;
  let n = 0;
  for (const f of files) {
    if (!String(f.path).startsWith(inbox + '/')) continue;
    const fm = f.frontmatter || null;
    if (!isWaitingFile(f.path, fm ? fm.processed : undefined) || isSetAside(skipped, f.path)) continue;
    n += 1;
  }
  return n;
}

/* The Inbox folder: a top-level folder named "… Inbox" (ICOR Interface's rule), else the first of `candidates`
 * (S.inboxFoldersOf) that exists. `tops`: the top-level folder names. */
function inboxFolderOf(tops, candidates, exists) {
  const t = (tops || []).find((n) => /(^|\s)Inbox$/i.test(n));
  if (t) return t;
  return (candidates || []).find((c) => !exists || exists(c)) || null;
}

/* THE INBOX NUMBER (2.14.2, validation weeks 2 and 3, M1): what inboxPage() gathered, counted once, for Today's
 * Inbox row, the Inbox view's status line and the App navigation's Inbox row alike. `page`: { waitingCount, lines,
 * sources } → { files, lines, sources, total }. */
function countsOf(page) {
  const p = page || {};
  const files = Number(p.waitingCount) || 0;
  const lines = Array.isArray(p.lines) ? p.lines.length : (Number(p.lines) || 0);
  const sources = Array.isArray(p.sources) ? p.sources.length : (Number(p.sources) || 0);
  return { files, lines, sources, total: files + lines + sources };
}

/* "1 thing to process", "5 things to process". */
function totalText(n) { return n === 1 ? '1 thing to process' : `${n} things to process`; }

/* The status line's words: "15 to process: 10 waiting in the Inbox · 3 lines from your daily notes · 2 sources to
 * read" (2.14.2: the total first, the number the navigation and Today show). */
function statusParts({ waiting = 0, lines = 0, sources = 0 } = {}) {
  return [
    { strong: String(waiting + lines + sources), text: ' to process: ' },
    { strong: String(waiting), text: ' waiting in the Inbox' },
    { sep: true, strong: String(lines), text: lines === 1 ? ' line from your daily notes' : ' lines from your daily notes' },
    { sep: true, strong: String(sources), text: sources === 1 ? ' source to read' : ' sources to read' },
  ];
}

/* The navigation's meta for the Inbox row: digits, or '' for none (an empty place says nothing). */
function navMeta(n) { return Number.isFinite(n) && n > 0 ? String(n) : ''; }
function navMetaLabel(n) { return n > 0 ? `${n} in the inbox` : ''; }

module.exports = {
  KNOWN_FOLDERS, GROUP_SHOWN, SKIP_KEEP_DAYS, isWaitingFile, placeOf, knownOf, ageDays, ageText, extWord, extIcon,
  isSetAside, setAside, bringBack, pruneSetAside, inboxGroups, waitingCount, inboxFolderOf, countsOf, totalText, statusParts, navMeta, navMetaLabel,
};
};

/* ===== src/intakepanel.js ===== */
__focusModules["intakepanel"] = function (module, exports, require) {
/* THE INBOX VIEW (2.8.0, ICOR-67): one page for everything waiting to be processed, drawn in Focus's dense row
 * language (Today's rows, the List's group heads): a 34px `.ik-group` head per group with its count, foldable; quiet
 * rows with the type badge (or the file's icon), the name, the kind and how long it has waited; an empty group says
 * so as an invitation. Select, then act: Context (2.9.0) shows the row's properties and actions, each with its key
 * (↵ open, F turn into an object, M move to a folder, P process, A ask the AI, X nothing to do, R the reading queue).
 * The data is intake.js's; the view (FocusInboxView) does the keys and the selection. */


const { setIcon } = require('obsidian');
const S = require('./schema');
const I = require('./intake');
const P = require('./process');
const UI = require('./ui');

/* The prompt "Process with Holista" puts in the chat, never sent by Focus. */
const INBOX_PROMPT = (name) => `Help me process [[${name}]] from my Inbox: say what it is and suggest where it goes (a project, a note, a source, a contact), then ask me before you change or move anything.`;

class InboxPanel {
  constructor(host, parent) {
    this.host = host;
    this.plugin = host.plugin;
    this.root = parent.createDiv('ifocus-today ifocus-inbox');
    this.folded = new Set();
    this.expanded = new Set();
  }

  destroy() {}

  render(data) {
    this.data = data;
    const root = this.root;
    root.empty();
    if (!data.inbox) {
      root.createDiv({ cls: 'ifocus-empty-line', text: 'This vault has no Inbox folder. Make a folder called "Inbox" and what lands in it waits here.' });
    }
    const counts = I.countsOf(data);
    this.empty(root, counts.files + ' waiting files · ' + counts.lines + ' earlier lines · ' + counts.sources + ' unread sources');
    for (const g of data.groups) this.fileGroup(root, g);
    this.linesGroup(root, data.lines);
    this.sourcesGroup(root, data.sources);
  }

  head(wrap, id, { title, count, icon, type }) {
    const folded = this.folded.has(id);
    const head = wrap.createEl('button', { cls: 'ik-group ifocus-group' });
    head.setAttr('aria-expanded', String(!folded));
    const caret = head.createSpan('ifocus-caret' + (folded ? ' is-folded' : ''));
    setIcon(caret, 'chevron-down');
    if (type) this.host.badge(head, type, 20);
    else { const i = head.createSpan('ifocus-group-icon'); setIcon(i, icon || 'folder'); }
    head.createSpan({ cls: 'ifocus-group-name', text: title });
    head.createSpan({ cls: 'ct', text: String(count) });
    head.addEventListener('click', () => { if (folded) this.folded.delete(id); else this.folded.add(id); this.redraw(); });
    return folded;
  }

  section(id, title) {
    const wrap = this.root.createDiv('ifocus-sec');
    wrap.dataset.section = id;
    return wrap;
  }

  list(wrap, label) {
    const list = wrap.createDiv('ifocus-rows');
    list.setAttr('role', 'listbox');
    UI.srName(list, label);
    return list;
  }

  empty(wrap, text) { wrap.createDiv({ cls: 'ifocus-empty-line ifocus-inbox-empty', text }); }

  more(wrap, id, n, text) {
    const b = wrap.createEl('button', { cls: 'ifocus-more', text: text || `${n} more` });
    b.addEventListener('click', () => { this.expanded.add(id); this.redraw(); });
  }

  /* ---- the files ---- */

  fileGroup(root, g) {
    const wrap = this.section(g.id);
    const folded = this.head(wrap, g.id, { title: g.title, count: g.items.length, icon: g.kind === 'handwriting' ? (S.iconOf(this.plugin.schema || null, 'handwriting') || g.icon) : g.icon });
    if (folded) return;
    if (!g.items.length) { this.empty(wrap, g.empty); return; }
    const list = this.list(wrap, `${g.title}, ${g.items.length}`);
    const all = this.expanded.has(g.id);
    const shown = all ? g.items : g.items.slice(0, I.GROUP_SHOWN);
    let sub = '';
    for (const it of shown) {
      if (it.sub !== sub) {
        sub = it.sub;
        if (sub) list.createDiv({ cls: 'ifocus-subhead', text: `${g.title} / ${sub.split('/').join(' / ')}` });
      }
      this.fileRow(list, it, g);
    }
    /* a sub-folder with nothing in it yet still shows, as a quiet sub-head, once every row is shown */
    if (shown.length === g.items.length) {
      const used = new Set(g.items.map((x) => x.sub));
      for (const sf of g.subs || []) if (!used.has(sf) && ![...used].some((u) => String(u).startsWith(sf + '/'))) list.createDiv({ cls: 'ifocus-subhead is-empty', text: `${g.title} / ${sf.split('/').join(' / ')} · empty` });
    }
    if (shown.length < g.items.length) this.more(wrap, g.id, g.items.length - shown.length);
  }

  fileRow(list, it, g) {
    const host = this.host;
    const el = list.createDiv('ifocus-drow ifocus-irow');
    const type = it.ext === 'md' ? host.typeOfPath(it.path) : null;
    if (type) host.badge(el, type, 20, null, it.path);
    else { const i = el.createSpan('ifocus-lead-icon'); setIcon(i, it.ext === 'md' ? 'file-text' : I.extIcon(it.ext)); }
    el.createSpan({ cls: 'ifocus-drow-title', text: it.ext === 'md' ? host.nameOf(it.path) : it.name });
    const meta = el.createSpan('ik-row__meta ifocus-meta');
    const kind = it.kindWord || (type ? S.labelOf(this.plugin.schema || null, type) : 'Note');
    meta.createSpan({ text: kind });
    meta.createSpan({ cls: 'ifocus-age', text: I.ageText(it.age) });
    host.addItem(el, this.fileSubject(it, g, type, kind));
  }

  fileSubject(it, g, type, kind) {
    const host = this.host;
    const plugin = this.plugin;
    const name = it.ext === 'md' ? host.nameOf(it.path) : it.name;
    const folder = it.path.slice(0, it.path.lastIndexOf('/'));
    const acts = [{ id: 'open', label: 'Open', icon: 'file-text', key: '↵', short: 'open', run: () => host.openNote(it.path) }];
    if (it.handwriting && host.hasCommand('icor-for-life-ink:process')) acts.push({ id: 'process', label: 'Process the handwriting', icon: 'pen-line', key: 'P', short: 'process', run: () => plugin.runOn(it.path, 'icor-for-life-ink:process') });
    else if (g.kind === 'scans' && host.hasCommand('icor-for-life-objects:new-object')) acts.push({ id: 'process', label: 'Process the scan', icon: 'scan-line', key: 'P', short: 'process', run: () => plugin.runOn(it.path, 'icor-for-life-objects:new-object') });
    if (it.ext === 'md' && host.hasCommand('icor-for-life-objects:change-type')) acts.push({ id: 'file', label: 'Turn into an object', icon: 'box', key: 'F', short: 'file it', run: () => plugin.runOn(it.path, 'icor-for-life-objects:change-type') });
    else if (it.ext !== 'md' && g.kind !== 'scans' && host.hasCommand('icor-for-life-objects:new-object')) acts.push({ id: 'file', label: 'File it as a new object', icon: 'box', key: 'F', short: 'file it', run: () => plugin.runOn(it.path, 'icor-for-life-objects:new-object') });
    if (host.hasCommand('file-explorer:move-file')) acts.push({ id: 'move', label: 'Move to a folder', icon: 'folder-input', key: 'M', short: 'move', run: () => plugin.runOn(it.path, 'file-explorer:move-file') });
    if (plugin.hasChat()) acts.push({ id: 'ai', label: `Process with ${host.leadName() || 'AI'}`, icon: 'sparkles', key: 'A', short: `ask ${host.leadName() || 'AI'}`, ai: true, run: () => host.openWithAi(INBOX_PROMPT(name), [it.path]) });
    acts.push({ id: 'skip', label: 'Nothing to do', icon: 'circle-slash', key: 'X', short: 'nothing to do', run: () => host.setAsideFile(it.path, name) });
    // 3.0.3: delete what was made by accident (an empty canvas, a stray note); to the vault's trash, with Undo
    acts.push({ id: 'delete', label: 'Delete', icon: 'trash-2', key: 'D', short: 'delete', run: () => host.deleteFile(it.path, name) });
    const props = [{ k: 'Kind', v: kind }, { k: 'Folder', v: folder }, { k: 'Waiting', v: it.age == null ? 'Not known' : (it.age === 0 ? 'Since today' : I.ageText(it.age)), num: true, empty: it.age == null }];
    const why = it.handwriting ? 'A page you wrote in ICOR Handwriting, not processed yet: read it into text and link it to what it is about.'
      : g.kind === 'scans' ? 'A scan waiting to be filed: make it a document or a source, linked to what it belongs to.'
        : `Waiting in ${g.kind === 'loose' ? 'the Inbox' : g.title}. File it where it belongs, or set it aside.`;
    return { id: `file:${it.path}`, type: type === null ? undefined : type, icon: type ? undefined : I.extIcon(it.ext), path: it.path, title: name,
      label: `${name}, ${kind}, ${I.ageText(it.age) || 'age not known'}`, kindLine: `${kind} · ${g.title}`, why, props,
      peek: it.ext === 'md' ? () => host.lastLineOf(it.path).then((t) => (t ? `Last line: “${t}”` : null)) : null, actions: acts };
  }

  /* ---- the daily notes' lines ---- */

  linesGroup(root, lines) {
    const id = 'inbox:daily';
    const wrap = this.section(id);
    const folded = this.head(wrap, id, { title: 'From your daily notes', count: lines.length, icon: 'quote' });
    if (folded) return;
    const days = (this.plugin.historyDays || P.EARLIER_DAYS) + 1;
    const flags = !!this.plugin.settings?.flaggedOnly;
    this.empty(wrap, flags && !this.plugin.showLegacyTags
      ? 'End a line with #review or leave an unchecked box to see it here from tomorrow. Previous ' + days + ' days.'
      : 'Reviewing open daily lines from the previous ' + days + ' days.');
    const mode = wrap.createEl('button', { cls: 'ifocus-more', text: flags ? 'Review all open lines instead' : 'Review only flags and open checkboxes' });
    mode.addEventListener('click', async () => {
      mode.disabled = true;
      this.plugin.settings.flaggedOnly = !flags;
      try { await this.plugin.saveSettings(); }
      catch { this.plugin.settings.flaggedOnly = flags; mode.disabled = false; this.empty(wrap, 'Could not save your review preference.'); return; }
      this.plugin.showLegacyTags = false;
      this.plugin.inboxMoved();
      this.plugin.side?.refresh();
      this.plugin.refreshViews(true);
    });
    const context = this.data.context || [];
    if (context.length) {
      const group = wrap.createEl('details', { cls: 'ifocus-daily-context' });
      group.createEl('summary', { text: 'On the day · ' + context.length + ' lines for context' });
      group.addEventListener('toggle', () => {
        if (!group.open || group.childElementCount > 1) return;
        let day = '';
        for (const l of context) {
          if (day !== l.day) { day = l.day; group.createEl('strong', { text: P.shortDay(day) }); }
          const line = group.createEl('button', { cls: 'ifocus-more', text: l.words });
          line.addEventListener('click', () => this.host.openLine(l));
        }
      });
    }
    const older = wrap.createEl('button', { cls: 'ifocus-more', text: 'Look back 30 more days' });
    older.addEventListener('click', () => {
      older.disabled = true;
      this.plugin.historyDays = days + 29;
      this.plugin.inboxMoved();
      this.plugin.refreshViews(true);
    });
    const tagged = wrap.createEl('button', { cls: 'ifocus-more', text: this.plugin.showLegacyTags ? 'Hide older tagged lines' : 'Review older tagged lines' });
    tagged.addEventListener('click', () => {
      this.plugin.showLegacyTags = !this.plugin.showLegacyTags;
      this.plugin.inboxMoved();
      this.plugin.refreshViews(true);
    });
    if (this.plugin.showLegacyTags) this.empty(wrap, 'Older versions could add #task, #note or #source without creating anything. Check for an existing destination before creating one.');
    if (!lines.length) return;
    const list = this.list(wrap, `From your daily notes, ${lines.length}`);
    const all = this.expanded.has(id);
    const shown = all ? lines : lines.slice(0, I.GROUP_SHOWN);
    for (const l of shown) {
      const el = list.createDiv('ifocus-drow ifocus-irow');
      const q = el.createSpan('ifocus-lead-icon');
      setIcon(q, 'quote');
      el.createSpan({ cls: 'ifocus-drow-title', text: l.words });
      const meta = el.createSpan('ik-row__meta ifocus-meta');
      meta.createSpan({ cls: 'ifocus-age', text: P.shortDay(l.day) });
      this.host.addItem(el, this.lineSubject(l));
    }
    if (shown.length < lines.length) this.more(wrap, id, lines.length - shown.length);
  }

  lineSubject(l) {
    const host = this.host;
    const file = host.data && host.data.dailyFiles ? host.data.dailyFiles.get(l.day) : null;
    const carry = (tag, label, key, icon) => ({ id: `carry-${tag}`, label, icon, key, short: label.toLowerCase(), run: () => host.carryLine(l, tag) });
    return { id: `line:${l.day}:${l.line}:${l.text}`, icon: 'quote', quote: true, title: l.words, label: `${l.words}, from ${P.shortDay(l.day)}`, kindLine: `Daily note · ${P.shortDay(l.day)}`,
      why: 'Open at line to read the whole thought. Creating a task, note or source adds a link here. Nothing to do hides the line and keeps your words.',
      props: [{ k: 'From', v: file ? file.basename : P.shortDay(l.day) }, { k: 'Written', v: P.shortDay(l.day), num: true }],
      doTitle: 'Carry on',
      actions: [
        carry('task', 'As a task', 'T', 'circle-check'),
        carry('note', 'As a note', 'N', 'file-text'),
        carry('source', 'As a source', 'S', 'globe'),
        { id: 'open', label: 'Open at line', icon: 'arrow-up-right', key: '↵', short: 'open', run: () => host.openLine(l) },
        { id: 'skip', label: 'Nothing to do', icon: 'circle-slash', key: 'X', short: 'nothing to do', run: () => host.setAsideLine(l) },
      ] };
  }

  /* ---- the sources ---- */

  sourcesGroup(root, sources) {
    const id = 'inbox:sources';
    const wrap = this.section(id);
    const schema = this.plugin.schema || null;
    const folded = this.head(wrap, id, { title: 'Sources to read', count: sources.length, type: S.T.source });
    if (folded) return;
    this.empty(wrap, 'Outer World · Set your Web Clipper template to folder 06 Sources and type source. Mark read when finished, then decide what to use.');
    if (!sources.length) return;
    const list = this.list(wrap, `Sources to read, ${sources.length}`);
    const all = this.expanded.has(id);
    const shown = all ? sources : sources.slice(0, I.GROUP_SHOWN);
    for (const s of shown) {
      const el = list.createDiv('ifocus-drow ifocus-irow');
      this.host.badge(el, S.T.source, 20, null, s.path);
      el.createSpan({ cls: 'ifocus-drow-title', text: this.host.nameOf(s.path) });
      const meta = el.createSpan('ik-row__meta ifocus-meta');
      if (s.kind) meta.createSpan({ text: s.kind });
      meta.createSpan({ cls: 'ifocus-age', text: I.ageText(s.age) });
      const name = this.host.nameOf(s.path);
      this.host.addItem(el, {
        id: `source:${s.path}`, type: S.T.source, path: s.path, title: name, label: `${name}, ${s.kind || S.labelOf(schema, S.T.source)}`,
        kindLine: `${S.labelOf(schema, S.T.source)} · not read yet`, why: 'Something someone else made, waiting to be read.',
        props: [{ k: 'Kind', v: s.kind || 'Not set', empty: !s.kind }, { k: 'Clipped', v: s.age == null ? 'Not known' : (s.age === 0 ? 'Today' : `${I.ageText(s.age)} ago`), num: true, empty: s.age == null }],
        actions: [
          { id: 'open', label: 'Open', icon: 'file-text', key: '↵', short: 'open', run: () => this.host.openNote(s.path) },
          { id: 'queue', label: 'Open the reading queue', icon: 'library', key: 'R', short: 'reading queue', run: () => this.plugin.openReadingQueue() },
        ],
      });
    }
    if (shown.length < sources.length) this.more(wrap, id, sources.length - shown.length, `${sources.length - shown.length} more`);
  }

  redraw() {
    this.host.resetItems();
    this.render(this.data);
    this.host.settleSelection();
  }
}

module.exports = { InboxPanel, INBOX_PROMPT };
};

/* ===== src/kinds.js ===== */
__focusModules["kinds"] = function (module, exports, require) {
/* THE KIND FILTER, FOLDED INTO ONE CONTROL (2.2.0, review #17).
 *
 * Up to 2.1.0 every kind was a chip of its own: thirteen chips on three rows
 * above the map and the list. Now one "Kind" button sits in the filter row
 * beside who and the range, and says what is chosen ("Every kind",
 * "Project", "Project +2"). It opens a small list: "Every kind", "My Life +
 * contacts", "Started projects only", then each kind with its colour dot.
 *
 * Keyboard: Enter, Space or ↓ on the button opens it; ↑↓ walk the options,
 * Space or Enter ticks one, Escape (or Tab) closes it and gives focus back to
 * the button. The footer shows those keys. A click outside closes it too. */


const { setIcon } = require('obsidian');
const S = require('./schema');
const UI = require('./ui');

/* The kinds list's keys, shown in its quiet foot (ICOR-33): the most used first, three at most. */
const KIND_KEYS = [['↑↓', 'choose'], ['space', 'tick'], ['esc', 'close']];

/* The options, in order. `present`: the kinds on the map now. Pure.
 * Each: { id, label, on, kind } with kind 'all' | 'toggle' | 'type'. */
function kindOptions(schema, present, filters) {
  const f = filters || {};
  const types = Array.isArray(f.types) ? f.types : [];
  const shown = new Set(present || []);
  for (const t of types) shown.add(t);
  const out = [
    { id: 'all', label: 'Every kind', on: !types.length && !f.myLife, kind: 'all' },
    { id: 'myLife', label: 'My Life + contacts', on: f.myLife === true, kind: 'toggle' },
    { id: 'activeOnly', label: 'Started projects only', on: f.activeOnly === true, kind: 'toggle' },
  ];
  for (const t of S.legendOrder(schema, shown)) out.push({ id: 'type:' + t, type: t, label: S.labelOf(schema, t), on: types.includes(t), kind: 'type' });
  return out;
}

/* What ticking an option changes in the filters. Pure. */
function toggleKind(filters, id) {
  const f = filters || {};
  const types = Array.isArray(f.types) ? f.types : [];
  if (id === 'all') return { types: [], myLife: false };
  if (id === 'myLife') return { myLife: !f.myLife };
  if (id === 'activeOnly') return { activeOnly: !f.activeOnly };
  if (typeof id === 'string' && id.startsWith('type:')) {
    const t = id.slice(5);
    return { types: types.includes(t) ? types.filter((x) => x !== t) : [...types, t] };
  }
  return {};
}

/* The button's words: "Every kind", "Project", "Project +2", "My Life + contacts". Pure. */
function kindButtonLabel(schema, filters) {
  const f = filters || {};
  const parts = [];
  if (f.myLife) parts.push('My Life + contacts');
  for (const t of Array.isArray(f.types) ? f.types : []) parts.push(S.labelOf(schema, t));
  if (f.activeOnly) parts.push('Started projects');
  if (!parts.length) return 'Every kind';
  return parts.length === 1 ? parts[0] : `${parts[0]} +${parts.length - 1}`;
}

/* Where the list opens, as its left edge relative to the control's left edge (2.2.2, R3-20).
 * It opens under the control's left edge when it fits in the pane; else its
 * right edge lines up with the control's right edge; and it never leaves the
 * pane on either side (`margin` px inside). All in CSS px, viewport-based. Pure. */
function popoverLeft({ anchorLeft, anchorRight, popWidth, paneLeft, paneRight, margin = 8 }) {
  const min = paneLeft + margin, max = paneRight - margin;
  let left = anchorLeft;
  if (left + popWidth > max) left = anchorRight - popWidth;
  if (left + popWidth > max) left = max - popWidth;
  if (left < min) left = min;
  return Math.round(left - anchorLeft);
}

/* The control. `host` gives colourOf(type), schema, filters and setFilters(patch). */
class KindPicker {
  constructor(host, parent, state) {
    this.host = host;
    this.state = state; // { open, index } kept by the view across redraws
    this.wrap = parent.createDiv('ifocus-kind');
    const f = host.filters;
    this.button = this.wrap.createEl('button', { cls: 'ifocus-kind-btn' + (kindButtonLabel(host.schema, f) === 'Every kind' ? '' : ' is-set') });
    this.button.setAttr('aria-haspopup', 'listbox');
    this.button.createSpan({ cls: 'ifocus-kind-label', text: kindButtonLabel(host.schema, f) });
    const chev = this.button.createSpan('ifocus-kind-chev');
    setIcon(chev, 'chevron-down');
    UI.srName(this.button, `Kind: ${kindButtonLabel(host.schema, f)}. Choose the kinds shown.`);
    this.button.addEventListener('click', (e) => { e.stopPropagation(); this.toggle(); });
    this.button.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' && !this.state.open) { e.preventDefault(); this.open(0); }
    });
    this.onDoc = (e) => { if (this.state.open && !this.wrap.contains(e.target)) this.close(false); };
    document.addEventListener('mousedown', this.onDoc, true);
    if (this.state.open) this.open(this.state.index || 0);
  }

  destroy() {
    document.removeEventListener('mousedown', this.onDoc, true);
  }

  toggle() { if (this.state.open) this.close(true); else this.open(0); }

  open(index) {
    this.state.open = true;
    this.button.setAttr('aria-expanded', 'true');
    if (this.pop) this.pop.remove();
    const pop = this.wrap.createDiv('ifocus-kind-pop');
    this.pop = pop;
    const list = pop.createDiv('ifocus-kind-list');
    list.setAttr('role', 'listbox');
    list.setAttr('aria-multiselectable', 'true');
    UI.srName(list, 'Kinds shown', pop);
    const opts = kindOptions(this.host.schema, this.host.presentKinds(), this.host.filters);
    this.items = [];
    opts.forEach((o, i) => {
      if (i === 3 && opts.length > 3) list.createDiv('ifocus-kind-sep');
      const it = list.createDiv('ifocus-kind-opt' + (o.on ? ' is-on' : ''));
      it.setAttr('role', 'option');
      it.setAttr('aria-selected', String(o.on));
      it.setAttr('tabindex', '-1');
      const box = it.createSpan('ifocus-kind-check');
      if (o.on) setIcon(box, 'check');
      if (o.kind === 'type') {
        const dot = it.createSpan('ifocus-chip-dot');
        dot.style.setProperty('--dot', this.host.colourOf(o.type));
      }
      it.createSpan({ cls: 'ifocus-kind-name', text: o.label });
      it.addEventListener('click', (e) => { e.stopPropagation(); this.pick(o, i); });
      it.addEventListener('keydown', (e) => this.onKey(e, o, i));
      this.items.push(it);
    });
    /* the keys: the kit's quiet foot (ICOR-33), at most three, the most used first */
    IcorKit.keyHints(pop, { hints: KIND_KEYS, bar: true, cls: 'ifocus-kind-foot' });
    this.place();
    const at = Math.max(0, Math.min(this.items.length - 1, index || 0));
    this.state.index = at;
    if (this.items[at]) this.items[at].focus();
  }

  /* Keep the list inside the pane (R3-20). */
  place() {
    const pane = this.wrap.closest('.ifocus-root') || document.body;
    if (!this.pop || typeof this.pop.getBoundingClientRect !== 'function') return;
    const a = this.wrap.getBoundingClientRect();
    const p = pane.getBoundingClientRect();
    const w = this.pop.getBoundingClientRect().width || this.pop.offsetWidth || 248;
    if (!p.width) return;
    this.pop.style.left = popoverLeft({ anchorLeft: a.left, anchorRight: a.right, popWidth: w, paneLeft: p.left, paneRight: p.right }) + 'px';
  }

  close(focusButton) {
    this.state.open = false;
    this.button.setAttr('aria-expanded', 'false');
    if (this.pop) { this.pop.remove(); this.pop = null; }
    if (focusButton) this.button.focus();
  }

  pick(o, i) {
    this.state.index = i;
    this.host.setFilters(toggleKind(this.host.filters, o.id));
  }

  onKey(e, o, i) {
    const n = this.items.length;
    let to = -1;
    if (e.key === 'ArrowDown') to = Math.min(n - 1, i + 1);
    else if (e.key === 'ArrowUp') to = Math.max(0, i - 1);
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = n - 1;
    if (to >= 0) { e.preventDefault(); e.stopPropagation(); this.state.index = to; this.items[to].focus(); return; }
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); this.pick(o, i); return; }
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); this.close(true); return; }
    if (e.key === 'Tab') this.close(false);
  }
}

module.exports = { KIND_KEYS, kindOptions, toggleKind, kindButtonLabel, popoverLeft, KindPicker };
};

/* ===== src/life.js ===== */
__focusModules["life"] = function (module, exports, require) {
/* WHERE A NOTE SITS IN THE MEMBER'S LIFE (2.0.0).
 *
 * Every note gets its Key Elements, goals and projects, by following the
 * fields the schema says link to them: a project's goal and Key Elements, a
 * goal's Key Elements, a habit's goals, a journal entry's projects and Key
 * Element, a task's `linked_note`. What a linked note sits in carries over:
 * a task for a project sits in the project's goal and its Key Element. Used
 * for the map's grouping, the list's "Group by" and the projects' roll-up. */


const S = require('./schema');

/* The link targets in one property value: "[[Garden Shed]]", "[[a|b]]",
 * a plain name, or a list of those. Returns the link texts. */
function linkTextsOf(value) {
  const out = [];
  const one = (v) => {
    if (typeof v !== 'string') return;
    const s = v.trim();
    if (!s) return;
    const m = /^\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]$/.exec(s);
    const t = (m ? m[1] : s).trim();
    if (t && !out.includes(t)) out.push(t);
  };
  if (Array.isArray(value)) value.forEach(one); else one(value);
  return out;
}

/* An index over the vault: lifeOf(path) -> { keyElements, goals, projects }
 * (arrays of vault paths, nearest first), and projectOfTask(path).
 *   typeOf(path), frontmatter(path): the note's type and properties
 *   resolve(linktext, sourcePath): a vault path, or null */
function makeLifeIndex({ schema, typeOf, frontmatter, resolve }) {
  const memo = new Map();
  const targets = (path, fields) => {
    const fm = frontmatter(path) || {};
    const out = [];
    for (const field of fields) {
      for (const t of linkTextsOf(fm[field])) {
        const p = resolve(t, path);
        if (p && p !== path && !out.includes(p)) out.push(p);
      }
    }
    return out;
  };
  const kind = (path, base) => S.isKindOf(schema, typeOf(path), base);

  function lifeOf(path, seen) {
    if (memo.has(path)) return memo.get(path);
    const visiting = seen || new Set();
    const empty = { keyElements: [], goals: [], projects: [] };
    if (visiting.has(path) || visiting.size > 12) return empty;
    visiting.add(path);
    const type = typeOf(path);
    const out = { keyElements: [], goals: [], projects: [] };
    const add = (list, p) => { if (p && !list.includes(p)) list.push(p); };
    const merge = (o) => {
      o.keyElements.forEach((p) => add(out.keyElements, p));
      o.goals.forEach((p) => add(out.goals, p));
      o.projects.forEach((p) => add(out.projects, p));
    };
    if (kind(path, S.T.keyElement)) add(out.keyElements, path);
    if (kind(path, S.T.goal)) add(out.goals, path);
    if (kind(path, S.T.project)) add(out.projects, path);
    if (type) {
      for (const p of targets(path, S.linkFieldsTo(schema, type, S.T.project))) { add(out.projects, p); merge(lifeOf(p, visiting)); }
      for (const p of targets(path, S.linkFieldsTo(schema, type, S.T.goal))) { add(out.goals, p); merge(lifeOf(p, visiting)); }
      for (const p of targets(path, S.linkFieldsTo(schema, type, S.T.keyElement))) add(out.keyElements, p);
      if (S.isKindOf(schema, type, S.T.task)) {
        for (const p of targets(path, [S.TASK_LINK_FIELD])) {
          if (kind(p, S.T.project) || kind(p, S.T.goal) || kind(p, S.T.keyElement)) merge(lifeOf(p, visiting));
        }
      }
    }
    visiting.delete(path);
    memo.set(path, out);
    return out;
  }

  /* The project a task is for: its `linked_note`, when that is a project. */
  function projectOfTask(path) {
    if (!kind(path, S.T.task)) return null;
    for (const p of targets(path, [S.TASK_LINK_FIELD])) if (kind(p, S.T.project)) return p;
    return null;
  }

  return { lifeOf, projectOfTask, linkTargets: targets };
}

module.exports = { linkTextsOf, makeLifeIndex };
};

/* ===== src/list.js ===== */
__focusModules["list"] = function (module, exports, require) {
/* THE LIST (2.5.0): a table, Linear style.
 *
 * Saved views as quiet tabs above (All · This week, my projects · Work with AI · +), one filter row (who, the range,
 * the kinds, and on the right how it is grouped), a header row (Name · Who · the last 7 days · Last), then groups by
 * Key Element (or kind, goal, project, none), each a 34px `.ik-group` head with its count and share, foldable. Each row:
 * the type badge, the name, who did the work, a 7-day strip of small bars (how much attention, by day), the day it
 * was last touched. Areas that got nothing are a head at the end ("Health 0 · no attention"). Selecting a row shows it in
 * Context, the same as on the Map. Up to 2.4 this was 51 cards in one column, fading downwards. */


const { setIcon } = require('obsidian');
const S = require('./schema');
const W = require('./who');
const D = require('./dates');
const V = require('./views');
const A = require('./attention');
const B = require('./board');
const UI = require('./ui');
const { nodeSubject, areaSubject, whoMark } = require('./map');

/* The short "where it belongs" of a row: a task's project, a project's goal, else the first Key Element. Pure. */
function contextOf(node, schema) {
  if (S.isKindOf(schema, node.type, S.T.task) && node.projects && node.projects[0]) return node.projects[0];
  if (S.isKindOf(schema, node.type, S.T.project) && node.goals && node.goals[0]) return node.goals[0];
  if (node.keyElements && node.keyElements[0] && node.keyElements[0] !== node.path) return node.keyElements[0];
  if (node.goals && node.goals[0] && node.goals[0] !== node.path) return node.goals[0];
  return null;
}

/* The words a screen reader hears for one row. Pure. */
function rowLabel(node, schema) {
  const who = node.who && node.who !== W.WHO.me ? `, ${W.WHO_LABEL[node.who]}` : '';
  return `${node.name}, ${S.labelOf(schema, node.type)}, ${D.agoText(node.lastDay)}${who}, Focus score ${A.round3(node.score)}. Open it.`;
}

/* The header of the bars column: the first and last weekday of the last 7 days ("Sat – Fri"). Pure. */
function barsHeader(now) {
  const d = now || new Date();
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const first = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 6);
  return `${days[first.getDay()]} – ${days[d.getDay()]}`;
}

/* 2.16.0: rows drawn in the first frame, then per frame */
const FIRST_ROWS = 80;
const CHUNK_ROWS = 160;

class ListPanel {
  constructor(host, parent) {
    this.host = host;
    this.plugin = host.plugin;
    this.root = parent.createDiv('ifocus-table');
    this.folded = new Set();
    this.zeroCount = 0;
  }

  destroy() {}

  /* `ranked`: the filtered nodes, ranked; `filters`; `emptyText`; `areas`: every Key Element with its goals. */
  render(ranked, filters, emptyText, areas) {
    this.args = [ranked, filters, emptyText, areas];
    const host = this.host;
    const schema = this.plugin.schema || null;
    const root = this.root;
    root.empty();
    const now = new Date();
    const head = root.createDiv('ifocus-thead');
    head.setAttr('aria-hidden', 'true');
    head.createSpan({ cls: 'ifocus-tc-name', text: 'Name' });
    head.createSpan({ cls: 'ifocus-tc-who', text: 'Who' });
    head.createSpan({ cls: 'ifocus-tc-bars', text: barsHeader(now) });
    head.createSpan({ cls: 'ifocus-tc-last', text: 'Last' });

    const shares = B.areaShares(ranked, schema);
    const shareOf = new Map(shares.areas.map((a) => [a.key, a.share]));
    const busy = new Set(shares.areas.map((a) => a.key));
    const zero = filters.groupBy === 'keyElement' ? (areas || []).filter((a) => a.path && !busy.has(a.path)) : [];
    this.zeroCount = (areas || []).filter((a) => a.path && !busy.has(a.path)).length;

    if (!ranked.length) {
      root.createDiv({ cls: 'ifocus-empty-line ifocus-table-empty', text: emptyText || 'Nothing here for these filters. Widen the range or clear a filter.' });
    }
    let groups = V.groupNodes(ranked, filters.groupBy, { nameOf: (p) => host.nameOf(p), labelOf: (t) => S.labelOf(schema, t) });
    if (filters.groupBy === 'keyElement') {
      /* busiest area first, as on the Map; "No Key Element" last */
      groups = groups.slice().sort((a, b) => (!a.key) - (!b.key) || (shareOf.get(b.key) || 0) - (shareOf.get(a.key) || 0));
      /* a Key Element's own note is its group's head, not a row inside itself (as on the Map), unless it is all there is */
      groups = groups.map((g) => {
        if (!g.key || g.nodes.length < 2 || !g.nodes.some((n) => n.path === g.key)) return g;
        return Object.assign({}, g, { nodes: g.nodes.filter((n) => n.path !== g.key) });
      });
    }
    /* 2.16.0 (ICOR-83: 600 rows at 20,000 notes held the List's first frame for 400 ms): the rows are drawn in order,
       the first screens at once (and always the selected row, so the selection stays where it was), the rest a frame
       later in chunks. Each row joins the keyboard's walk as it is drawn, in the order of the page. */
    const steps = [];
    for (const g of groups) {
      const key = g.key || '__none';
      const folded = this.folded.has(key);
      let body = null, rows = null;
      steps.push(() => {
        body = root.createDiv('ifocus-tgroup');
        if (g.label) {
          const gh = body.createEl('button', { cls: 'ik-group ifocus-group' });
          gh.setAttr('aria-expanded', String(!folded));
          const caret = gh.createSpan('ifocus-caret' + (folded ? ' is-folded' : ''));
          setIcon(caret, 'chevron-down');
          if (filters.groupBy === 'type') host.badge(gh, g.key, 20);
          else if (g.key) host.badge(gh, host.typeOfPath(g.key), 20, null, g.key);
          else host.badge(gh, '', 20);
          gh.createSpan({ cls: 'ifocus-group-name', text: g.label });
          gh.createSpan({ cls: 'ct', text: String(g.nodes.length) });
          if (filters.groupBy === 'keyElement' && g.key) gh.createSpan({ cls: 'ct', text: B.pct(shareOf.get(g.key) || 0) });
          gh.addEventListener('click', () => { if (folded) this.folded.delete(key); else this.folded.add(key); this.redraw(); });
        }
        if (folded) return;
        rows = body.createDiv('ifocus-trows');
        rows.setAttr('role', 'listbox');
        UI.srName(rows, g.label || 'Items');
      });
      if (folded) continue;
      for (const n of g.nodes) {
        const step = () => this.row(rows, n, now, schema);
        step.id = 'list:' + n.path;
        steps.push(step);
      }
    }
    for (const area of zero) {
      steps.push(() => {
        const body = root.createDiv('ifocus-tgroup');
        const gh = body.createDiv('ik-group ifocus-group is-zero');
        gh.createSpan('ifocus-caret is-blank');
        host.badge(gh, S.T.keyElement, 20, 'quiet', area.path);
        gh.createSpan({ cls: 'ifocus-group-name', text: area.name });
        gh.createSpan({ cls: 'ct', text: '0' });
        gh.createSpan({ cls: 'ct', text: 'no attention' });
        host.addItem(gh, areaSubject(host, area, 'list', filters.range, filters.span || null));
      });
    }
    const job = this.job = {};
    const want = host.selected && host.selected.list;
    const wantAt = steps.findIndex((st) => st.id && st.id === want);
    let i = 0;
    const firstUpTo = Math.max(FIRST_ROWS, wantAt + 1 + 10);
    for (; i < steps.length && i < firstUpTo; i++) steps[i]();
    const win = root.ownerDocument && root.ownerDocument.defaultView;
    const later = win && typeof win.requestAnimationFrame === 'function' ? (fn) => win.requestAnimationFrame(fn) : null;
    if (!later) { for (; i < steps.length; i++) steps[i](); return; }
    const more = () => {
      if (this.job !== job) return;
      const end = Math.min(steps.length, i + CHUNK_ROWS);
      for (; i < end; i++) steps[i]();
      if (i < steps.length) later(more);
    };
    if (i < steps.length) later(more);
  }

  row(parent, n, now, schema) {
    const host = this.host;
    const row = parent.createDiv('ifocus-trow');
    const name = row.createSpan('ifocus-tc-name');
    host.badge(name, n.type, 20, null, n.path);
    name.createSpan({ cls: 'ifocus-trow-name', text: n.name });
    const who = row.createSpan('ifocus-tc-who');
    whoMark(who, n.who);
    who.createSpan({ text: n.who === W.WHO.together ? 'With AI' : n.who === W.WHO.ai ? 'AI only' : 'You' });
    const bars = row.createSpan('ifocus-tc-bars ifocus-bars');
    bars.setAttr('aria-hidden', 'true');
    for (const v of B.dayBars(n, 7)) {
      const b = bars.createSpan('ifocus-bar' + (v ? '' : ' is-zero'));
      if (v) b.style.setProperty('--h', String(Math.max(0.25, v)));
    }
    row.createSpan({ cls: 'ifocus-tc-last', text: B.dayWord(n.lastDay, now) });
    const sub = nodeSubject(host, n, { now, from: 'list' });
    sub.label = rowLabel(n, schema);
    host.addItem(row, sub);
  }

  redraw() {
    this.host.resetItems();
    this.render(...this.args);
    this.host.settleSelection();
  }

  focusFirst() {
    const first = this.root.querySelector('.ifocus-item');
    if (first) first.focus();
  }
}

module.exports = { ListPanel, contextOf, rowLabel, barsHeader };
};

/* ===== src/live.js ===== */
__focusModules["live"] = function (module, exports, require) {
/* THE LIVE INDEX (2.16.0, ICOR-83: speed at 20,000 notes).
 *
 * At 20,000 notes every full pass over the vault costs tens of milliseconds, and Focus made several on every draw and
 * on every save of a daily note (the scale test of 7 Dec 2026: 700 ms of Focus's own work per save, 0.5 to 0.8 s to
 * open Today, the Map or the List). This index keeps what those passes looked for, kept current by Obsidian's own
 * events, so a draw reads it instead of the vault:
 *
 *   - counters ("generations") that move when something they stand for changed, so every cache in Focus can say
 *     "nothing I read changed" with one comparison:
 *       gen        anything at all: a file written, made, moved or deleted, a note's metadata, a link resolved
 *       struct     a file or folder made, moved or deleted (the set of paths, and what a link resolves to)
 *       meta       a note's properties (frontmatter) changed, or a note's properties were read for the first time
 *       pastDaily  a daily note of a day before today was written (To process and the Inbox read only those)
 *       inbox      a file under the Inbox folder was written
 *     A body edit of today's daily note moves only `gen`: To process, This quarter and the Inbox number read nothing
 *     it changes, so they keep what they have.
 *   - every note's own `type` (by path), for the notes of a type without a pass over the vault;
 *   - every daily note's day (by path, the kit's rule: the Daily notes folder and format, or a scratchpad), for the
 *     daily notes by day without a pass over the vault.
 *
 * Stale counts are worse than slow ones, so the index errs on the side of moving a counter: a folder moved or deleted,
 * a note it has not seen, a change before it was built all count as changes, and anything it cannot follow (a folder's
 * rename, the daily notes setting changed) makes it start again from the vault on the next question. No reading of a
 * note's text here; no DOM. `opts`: { dateOf(path) -> 'YYYY-MM-DD' | null, dailyKey() -> string (the daily notes
 * folder: when it changes, every daily note's day is worked out again; so does a change to the Daily notes or Templates
 * settings, which the index hears through their files), inboxFolder() -> path | null,
 * today() -> 'YYYY-MM-DD' }. */


const S = require('./schema');

const isFolder = (f) => !!f && (Array.isArray(f.children) || (f.children !== undefined && f.extension === undefined));
const isNote = (f) => !!f && typeof f.path === 'string' && /\.md$/i.test(f.path) && !isFolder(f);

/* A note's properties as one short string: equal strings, equal properties (a 53-bit hash of their JSON and its length,
   not the JSON itself: 20,000 notes' properties would otherwise be held twice). */
function propsSig(frontmatter) {
  if (!frontmatter || typeof frontmatter !== 'object') return '';
  let json;
  try { json = JSON.stringify(frontmatter); } catch (e) { return String(Math.random()); }
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < json.length; i++) { const c = json.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `${json.length}:${(4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36)}`;
}

class LiveIndex {
  constructor(app, opts = {}) {
    this.app = app;
    this.opts = opts;
    this.gen = 0;
    this.struct = 0;
    this.meta = 0;
    this.pastDaily = 0;
    this.inbox = 0;
    /* path -> the note's own type ('' for none); path -> its properties' string */
    this.types = new Map();
    this.sigs = new Map();
    /* own type -> Set of paths */
    this.byType = new Map();
    /* path -> its day, for the daily notes only, in the vault's order */
    this.days = new Map();
    this.daysVersion = 0;
    this.dailyKey = null;
    this.built = false;
    this.listeners = new Set();
    this.memo = new Map();
    this.rec = null;
    this.driftTotal = 0;
    this.lastReconcile = null;
  }

  /* ---- what the events tell ---- */

  /* Obsidian's events, through the plugin (unregistered with it). */
  watch(plugin) {
    const vault = this.app.vault, mc = this.app.metadataCache;
    plugin.registerEvent(mc.on('changed', (file, _data, cache) => this.changed(file, cache)));
    plugin.registerEvent(mc.on('resolved', () => this.bump({})));
    plugin.registerEvent(vault.on('modify', (file) => this.modified(file)));
    plugin.registerEvent(vault.on('create', (file) => this.created(file)));
    plugin.registerEvent(vault.on('delete', (file) => this.deleted(file)));
    plugin.registerEvent(vault.on('rename', (file, oldPath) => this.renamed(file, oldPath)));
    /* the Daily notes and Templates settings (their files in the settings folder): every daily note's day again */
    plugin.registerEvent(vault.on('raw', (path) => { if (this.isDailySetting(path)) this.settingsChanged(); }));
    return this;
  }

  isDailySetting(path) {
    const dir = (this.app.vault && this.app.vault.configDir) || '.obsidian';
    return path === `${dir}/daily-notes.json` || path === `${dir}/templates.json`;
  }

  settingsChanged() {
    if (this.built) this.dailyKey = null;
    this.bump({ meta: true, pastDaily: true });
  }

  /* `cb(what)` after every change: what = { struct, meta, pastDaily, inbox } (true where that counter moved). */
  onChange(cb) { this.listeners.add(cb); return () => this.listeners.delete(cb); }

  bump(what) {
    this.gen += 1;
    if (what.struct) this.struct += 1;
    if (what.meta) this.meta += 1;
    if (what.pastDaily) this.pastDaily += 1;
    if (what.inbox) this.inbox += 1;
    if (what.struct || what.meta) this.memo.clear();
    for (const cb of [...this.listeners]) { try { cb(what); } catch (e) { console.error('ICOR Focus: a live index listener failed', e); } }
  }

  inInbox(path) {
    let folder = null;
    try { folder = this.opts.inboxFolder ? this.opts.inboxFolder() : null; } catch (e) { folder = null; }
    return !!folder && typeof path === 'string' && (path === folder || path.startsWith(folder + '/'));
  }

  isPastDaily(path) {
    const today = this.today();
    let day = this.built && this.dailyKey === this.currentDailyKey() ? this.days.get(path) : undefined;
    if (day === undefined) { try { day = this.opts.dateOf ? this.opts.dateOf(path) : null; } catch (e) { day = null; } }
    return !!day && day < today;
  }

  today() {
    if (this.opts.today) return this.opts.today();
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  /* A note's metadata was (re)read: its properties may have changed, or only its text. */
  changed(file, cache) {
    if (!file || typeof file.path !== 'string') return this.bump({ meta: true });
    const path = file.path;
    const fm = cache && cache.frontmatter !== undefined ? cache.frontmatter : ((this.app.metadataCache.getFileCache(file) || {}).frontmatter);
    const sig = propsSig(fm);
    const known = this.built && this.sigs.has(path);
    const meta = !known || this.sigs.get(path) !== sig;
    if (this.built && meta) { this.setNote(path, S.typeOfNote(fm), sig); this.setDay(path); }
    this.bump({ meta, pastDaily: this.isPastDaily(path), inbox: this.inInbox(path) });
  }

  /* A file was written (any file: a scan in the Inbox has no metadata). */
  modified(file) {
    const path = file && file.path;
    /* a source's time is its file's birth time; where the system gives none it is its file time, which a write moves:
       then the sources to read (their order and age) moved too, and they count as the Inbox's */
    let timed = false;
    if (path && this.built && !(file.stat && file.stat.ctime) && this.opts.timeMatters) { try { timed = !!this.opts.timeMatters(path, this.types.get(path)); } catch (e) { timed = true; } }
    this.bump({ pastDaily: !!path && /\.md$/i.test(path) && this.isPastDaily(path), inbox: (!!path && this.inInbox(path)) || timed });
  }

  created(file) {
    if (this.built && isNote(file)) {
      const fm = (this.app.metadataCache.getFileCache(file) || {}).frontmatter;
      this.setNote(file.path, S.typeOfNote(fm), propsSig(fm));
      this.setDay(file.path);
    }
    this.bump({ struct: true, meta: true, pastDaily: true, inbox: this.inInbox(file && file.path) });
  }

  deleted(file) {
    const path = file && file.path;
    if (this.built) {
      if (isFolder(file) || !path) this.reset();
      else this.drop(path);
    }
    this.bump({ struct: true, meta: true, pastDaily: true, inbox: this.inInbox(path) });
  }

  renamed(file, oldPath) {
    if (this.built) {
      if (isFolder(file) || typeof oldPath !== 'string') this.reset();
      else {
        const type = this.types.get(oldPath);
        const sig = this.sigs.get(oldPath);
        this.drop(oldPath);
        if (isNote(file)) {
          if (type === undefined) {
            const fm = (this.app.metadataCache.getFileCache(file) || {}).frontmatter;
            this.setNote(file.path, S.typeOfNote(fm), propsSig(fm));
          } else this.setNote(file.path, type, sig);
          this.setDay(file.path);
        }
      }
    }
    this.bump({ struct: true, meta: true, pastDaily: true, inbox: this.inInbox(oldPath) || this.inInbox(file && file.path) });
    /* whatever reads the metadata cache under the new path reads it again once the cache has moved too (Obsidian moves
       it on the same event; a listener heard before it would otherwise keep an answer made from nothing) */
    this.soon(() => this.bump({ meta: true }));
  }

  soon(fn) {
    try { (typeof window !== 'undefined' && window.setTimeout ? window.setTimeout.bind(window) : setTimeout)(fn, 0); } catch (e) { try { setTimeout(fn, 0); } catch (e2) { /* none */ } }
  }

  /* ---- the maps ---- */

  setNote(path, type, sig) {
    const was = this.types.get(path);
    if (was !== undefined && was !== type) { const s = this.byType.get(was); if (s) { s.delete(path); if (!s.size) this.byType.delete(was); } }
    this.types.set(path, type);
    this.sigs.set(path, sig);
    if (!this.byType.has(type)) this.byType.set(type, new Set());
    this.byType.get(type).add(path);
  }

  drop(path) {
    const was = this.types.get(path);
    if (was !== undefined) { const s = this.byType.get(was); if (s) { s.delete(path); if (!s.size) this.byType.delete(was); } }
    this.types.delete(path);
    this.sigs.delete(path);
    if (this.days.delete(path)) this.daysVersion += 1;
  }

  setDay(path) {
    let day = null;
    try { day = this.opts.dateOf ? this.opts.dateOf(path) : null; } catch (e) { day = null; }
    const had = this.days.get(path);
    if (day) { if (had !== day) { this.days.set(path, day); this.daysVersion += 1; } } else if (had !== undefined) { this.days.delete(path); this.daysVersion += 1; }
  }

  currentDailyKey() {
    try { return this.opts.dailyKey ? String(this.opts.dailyKey()) : ''; } catch (e) { return ''; }
  }

  /* Start again from the vault on the next question. */
  reset() {
    this.built = false;
    this.types.clear(); this.sigs.clear(); this.byType.clear(); this.days.clear();
    this.daysVersion += 1;
    this.memo.clear();
  }

  /* One pass over the vault, the first time a question needs it (and after a reset). */
  ensure() {
    const key = this.currentDailyKey();
    if (this.built && this.dailyKey === key) return this;
    if (this.built && this.dailyKey !== key) {
      /* the daily notes setting changed: only the days are worked out again */
      this.dailyKey = key;
      this.days.clear();
      for (const path of this.types.keys()) this.setDay(path);
      this.daysVersion += 1;
      this.memo.clear();
      return this;
    }
    this.types.clear(); this.sigs.clear(); this.byType.clear(); this.days.clear();
    const mc = this.app.metadataCache;
    for (const f of this.app.vault.getMarkdownFiles()) {
      if (!isNote(f)) continue;
      const fm = (mc.getFileCache(f) || {}).frontmatter;
      this.setNote(f.path, S.typeOfNote(fm), propsSig(fm));
    }
    this.dailyKey = key;
    this.built = true;
    for (const path of this.types.keys()) this.setDay(path);
    this.daysVersion += 1;
    this.memo.clear();
    return this;
  }

  /* ---- the safety net ---- */

  /* RECONCILE (2.16.0): an event Obsidian never sent, or sent in an order the handlers above did not foresee (a rename
     heard before the metadata cache moved, a file made with no 'changed' after it), would leave the index wrong for
     good. So, in idle time every few minutes (plugin.reconcileSoon), the index is checked against the vault in small
     slices: each note's type, properties and day as Obsidian's metadata cache has them now, and no path the vault no
     longer holds. What differs is put right in place, counted (`driftTotal`, for debugging) and announced as a change
     of everything, so every cache built on the index lets go. Each slice compares the vault and the index at one
     moment, so events between slices cannot make a false difference. */
  startReconcile() {
    if (!this.built) return false;
    this.rec = { files: this.app.vault.getMarkdownFiles().slice(), i: 0, drift: 0, key: this.currentDailyKey() };
    return true;
  }

  /* One slice: files while `timeLeft()` says there is time (at least one). True when the whole pass is done. */
  reconcileStep(timeLeft = () => Infinity) {
    const rec = this.rec;
    if (!rec || !this.built) { this.rec = null; return true; }
    if (rec.key !== this.currentDailyKey() || this.dailyKey !== rec.key) { this.rec = null; return true; } // a setting moved: ensure() starts again
    const mc = this.app.metadataCache;
    let n = 0;
    while (rec.i < rec.files.length && (n === 0 || timeLeft() > 1)) {
      const f = rec.files[rec.i++];
      n += 1;
      if (!isNote(f) || this.app.vault.getAbstractFileByPath(f.path) !== f) continue; // gone or moved since the pass began
      const fm = (mc.getFileCache(f) || {}).frontmatter;
      const sig = propsSig(fm), type = S.typeOfNote(fm);
      if (this.sigs.get(f.path) !== sig || this.types.get(f.path) !== type) { this.setNote(f.path, type, sig); rec.drift += 1; }
      let day = null;
      try { day = this.opts.dateOf ? this.opts.dateOf(f.path) : null; } catch (e) { day = null; }
      if ((this.days.get(f.path) || null) !== (day || null)) { this.setDay(f.path); rec.drift += 1; }
    }
    if (rec.i < rec.files.length) return false;
    /* the paths the index holds that the vault no longer has (a delete or a rename it never heard) */
    for (const path of [...this.types.keys()]) {
      const f = this.app.vault.getAbstractFileByPath(path);
      if (!f || !isNote(f)) { this.drop(path); rec.drift += 1; }
    }
    for (const path of [...this.days.keys()]) if (!this.types.has(path)) { this.days.delete(path); this.daysVersion += 1; rec.drift += 1; }
    this.rec = null;
    this.lastReconcile = { drift: rec.drift, files: rec.files.length };
    if (rec.drift) {
      this.driftTotal = (this.driftTotal || 0) + rec.drift;
      try { console.debug(`ICOR Focus: the live index put ${rec.drift} things right after a check against the vault`); } catch (e) { /* no console */ }
      this.memo.clear();
      this.bump({ struct: true, meta: true, pastDaily: true, inbox: true });
    }
    return true;
  }

  /* The whole check at once (the gates). Returns how many things it put right. */
  reconcileNow() {
    if (!this.startReconcile()) return 0;
    this.reconcileStep();
    return this.lastReconcile ? this.lastReconcile.drift : 0;
  }

  /* ---- the questions ---- */

  /* The paths of the notes whose type is `base` or a kind of it (the schema's `extends`). */
  pathsOf(schema, base) {
    this.ensure();
    const key = `of\n${base}`;
    const hit = this.memo.get(key);
    if (hit && hit.schema === schema) return hit.value;
    const out = [];
    for (const [type, paths] of this.byType) if (type && S.isKindOf(schema, type, base)) for (const p of paths) out.push(p);
    this.memo.set(key, { schema, value: out });
    return out;
  }

  /* The notes (TFiles) whose type is `base` or a kind of it. */
  filesOf(schema, base) {
    const out = [];
    for (const p of this.pathsOf(schema, base)) { const f = this.app.vault.getAbstractFileByPath(p); if (f) out.push(f); }
    return out;
  }

  /* The daily notes by their day, only those inside `folder` when one is given. Two notes of one day: the first path
     in sort order (pickDaily; the vault's own order moves with every rename). A new Map each time the days changed; the
     same one otherwise. */
  dailyByDay(folder) {
    this.ensure();
    const key = `daily\n${folder || ''}`;
    const hit = this.memo.get(key);
    if (hit && hit.v === this.daysVersion) return hit.value;
    const out = new Map();
    for (const [path, day] of this.days) {
      if (folder && !path.startsWith(folder + '/')) continue;
      const had = out.get(day);
      if (had && had.path < path) continue;
      const f = this.app.vault.getAbstractFileByPath(path);
      if (f) out.set(day, f);
    }
    this.memo.set(key, { v: this.daysVersion, value: out });
    return out;
  }

  /* Every daily note whose day is from `from` to `to` (two of one day included), inside `folder` when one is given. */
  dailyBetween(from, to, folder) {
    this.ensure();
    const out = [];
    for (const [path, day] of this.days) {
      if (day < from || day > to || (folder && !path.startsWith(folder + '/'))) continue;
      const f = this.app.vault.getAbstractFileByPath(path);
      if (f) out.push(f);
    }
    return out;
  }

  /* One string that changes whenever any of the named counters moved: a cache's key. */
  key(...names) {
    /* built first: a change heard before the index was built counts as a change of everything, every time */
    this.ensure();
    return names.map((n) => `${n}:${this[n]}`).join('|');
  }
}

/* Two daily notes of one day: the one whose path sorts first (the same rule with and without the index). */
function pickDaily(map, day, f) {
  const had = map.get(day);
  if (!had || f.path < had.path) map.set(day, f);
}

module.exports = { LiveIndex, propsSig, pickDaily };
};

/* ===== src/map.js ===== */
__focusModules["map"] = function (module, exports, require) {
/* THE MAP (2.5.0): the life board (the 3 Dec spec, drawn in INKLINERL's dense layer).
 *
 * One status line says the answer ("Company took about half of your week. ● Health got none.", the small marker dot
 * is the only marker in the view), one bar shows each area's share in tones of the text colour, a legend names them,
 * one line counts who did the work (each part a button that filters). Then one `.ik-group` per area of life, busiest
 * first, its items as type-badge cells in attention order (the top fifth lit, the lowest 30 % quiet), "Not connected"
 * for items in no area, and "No attention in 7 days" as rows you can select. The selected cell shows in Context
 * (2.9.0): where it sits, who did the work, the last 7 days, and Open. Up to 2.4 this was a radial force graph on a
 * canvas: rings, slices, shapes and link lines you had to learn; it is gone, with its settings panel.
 *
 * 2.10.0 (ICOR-59, 5 Dec: "the previous circled graph view explained much better what is closest to me right now
 * bring it back but redesign it in an INKLINERL style"): the Map is a circle again, by default (src/radial.js, laid out
 * by src/radial-layout.js): you in the centre, distance as time, one sector per area of life, type badges sized by
 * attention, the goals, projects and habits nothing touched as hollow rings at the edge. The board stays as the Map's
 * other shape, Groups (Circle · Groups in the filters, remembered per device); a pane under 560 px, a phone, or a
 * circle that cannot fit shows it too. */


const { setIcon, Platform } = require('obsidian');
const S = require('./schema');
const W = require('./who');
const B = require('./board');
const UI = require('./ui');
const D = require('./dates');
const RL = require('./radial-layout');
const { RadialMap, dayWords } = require('./radial');
const { glyphOfStatus } = require('./glyphs');

/* The Map's shape, per device (App.loadLocalStorage, never synced): 'circle' (the default) or 'groups'. */
const SHAPE_KEY = 'icor-focus-map-shape';
const SHAPES = ['circle', 'groups'];
const SHAPE_LABEL = { circle: 'Circle', groups: 'Groups' };
const SIGNAL_WORDS = { edits: 'Edited', mentions: 'Named in daily notes', backlinks: 'Linked from notes', opens: 'Opened', ai: 'Changed by the AI', tasks: 'Work on its tasks' };

/* A node in Context (2.9.0), for the Map and the List: where it sits, who did the work, the last 7 days, its
   actions. `host` is the view. */
function nodeSubject(host, node, { now = new Date(), from = 'map', circle = false, range = 7, span = null } = {}) {
  const schema = host.plugin.schema || null;
  const label = S.labelOf(schema, node.type);
  const day = B.dayWord(node.lastDay, now);
  /* a Key Element is its own area (it is listed under itself on the Map) */
  const kes = S.isKindOf(schema, node.type, S.T.keyElement) ? [node.path] : (node.keyElements || []).filter((k) => k !== node.path);
  const props = [];
  props.push(kes[0] ? { k: 'Area', v: host.nameOf(kes[0]), type: S.T.keyElement, path: kes[0] } : { k: 'Area', v: 'Not connected', empty: true });
  if (kes.length > 1) props.push({ k: 'Also in', v: kes.slice(1).map((k) => host.nameOf(k)).join(', ') });
  const goal = (node.goals || []).find((g) => g !== node.path);
  if (goal) props.push({ k: 'Goal', v: host.nameOf(goal), type: S.T.goal, path: goal });
  const project = (node.projects || []).find((p) => p !== node.path);
  if (project) props.push({ k: 'Project', v: host.nameOf(project), type: S.T.project, path: project });
  if (circle && node.status) props.push({ k: 'State', v: S.PROJECT_STATUS_LABEL[node.status] || 'Started', status: glyphOfStatus(node.status) });
  props.push({ k: 'Who', v: B.whoWords(node.who) });
  /* the circle (2.10.0): the ring (what decides the distance), the last 7 days as boxes, and below, what took the
     attention (what decides the size) */
  if (circle) {
    props.push({ k: 'Ring', v: `${RL.RING_NAMES[RL.ringOf(node.lastDay)]} · last touched ${day}` });
    props.push({ k: 'Last 7 days', boxes: dayBoxes(node) });
  } else {
    props.push({ k: 'Last 7 days', bars: B.dayBars(node, 7) });
    props.push({ k: 'Last touched', v: day, num: true });
  }
  const days = new Set([...(node.days ? [].concat(node.days.member || [], node.days.edits || [], node.days.ai || [], node.days.together || []) : [])]);
  const during = circle && span ? ` ${span.when}` : circle && range === 7 ? ' this week' : circle && range === 0 ? ' today' : '';
  const why = days.size ? `${B.whoWords(node.who)} worked on it on ${days.size} ${days.size === 1 ? 'day' : 'days'}${during}${kes.length > 1 ? `; its attention is split ${kes.length} ways` : ''}.` : '';
  const actions = [{ label: 'Open', icon: 'file-text', key: '↵', short: 'open', run: () => host.openNote(node.path) }];
  /* an empty Area is a verb (rule 8): Set area */
  if (circle && !kes[0]) {
    props[0] = { k: 'Area', v: 'Set area', empty: true, action: 'area' };
    actions.push({ id: 'area', label: 'Set area', icon: 'gem', short: 'set area', prop: 'Area', run: () => linkArea(host, node.path) });
  }
  actions.push({ label: 'Open in a new tab', icon: 'external-link', key: '⌘↵', run: () => host.openNote(node.path, false) });
  if (S.isKindOf(schema, node.type, S.T.project) && host.plugin.hasPlanner && host.plugin.hasPlanner()) {
    actions.push({ label: 'Open in the Planner', icon: 'folder-kanban', key: 'P', short: 'planner', run: () => host.openProject(node.path) });
  }
  if (host.plugin.hasChat && host.plugin.hasChat()) {
    const lead = host.leadName() || 'AI';
    actions.push({ label: `Ask ${lead} about it`, icon: 'sparkles', key: 'A', short: `ask ${lead}`, ai: true,
      run: () => host.openWithAi(`What is going on with [[${host.nameOf(node.path)}]]? Read it and what links to it, and tell me in a few lines what I should do next. Ask me before you change anything.`, [node.path]) });
  }
  return {
    id: `${from}:${node.path}`, type: node.type, path: node.path, title: node.name, kindLine: `${label} · ${day}`, why, props, actions,
    sections: circle ? signalSections(node) : undefined,
    label: `${node.name}, ${label}, ${kes[0] ? host.nameOf(kes[0]) : 'not connected'}, ${day}, ${B.whoWords(node.who).toLowerCase()}`,
  };
}

/* The last 7 days as seven boxes, oldest first: 'ai' a day with the AI, 'me' a day of your own, '' none. Pure. */
function dayBoxes(node) {
  const d = node.days || {};
  const has = (k, i) => (d[k] || []).includes(i);
  const out = [];
  for (let i = 6; i >= 0; i--) {
    if (has('together', i) || has('ai', i)) out.push('ai');
    else if (has('member', i) || has('edits', i) || (Array.isArray(node.byDay) && node.byDay[i] > 0)) out.push('me');
    else out.push('');
  }
  return out;
}

/* "What took your attention": the item's attention split by signal, largest first (what decides its size, not its
   distance). Pure. */
function signalSections(node) {
  const sig = Object.entries(node.signals || {}).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).slice(0, 4);
  if (!sig.length) return [];
  const total = sig.reduce((n, [, v]) => n + v, 0) || 1;
  return [{ title: 'What took your attention', rows: sig.map(([k, v]) => ({ k: SIGNAL_WORDS[k] || k, v: `${Math.max(1, Math.round((v / total) * 100))}%`, num: true })) }];
}

/* Set area: the note with ICOR Objects' Connections panel, where its Key Element is set. */
function linkArea(host, path) {
  host.openNote(path, false);
  if (host.hasCommand && host.hasCommand('icor-for-life-objects:show-connections')) window.setTimeout(() => host.runCommand('icor-for-life-objects:show-connections'), 150);
}

/* A drifting goal, project or habit in Context: nothing touched it in the range, so it sits at the edge. */
function driftSubject(host, d) {
  const schema = host.plugin.schema || null;
  const label = S.labelOf(schema, d.type);
  const area = host.nameOf(d.keyElement);
  const props = [{ k: 'Area', v: area, type: S.T.keyElement, path: d.keyElement }];
  if (d.goal) props.push({ k: 'Goal', v: host.nameOf(d.goal), type: S.T.goal, path: d.goal });
  props.push({ k: 'Ring', v: `${RL.RING_NAMES[RL.ringOf(d.day == null ? 999 : d.day)]} · ${d.day == null ? 'not touched lately' : `last touched ${d.day} days ago`}` });
  const actions = [{ label: 'Open', icon: 'file-text', key: '↵', short: 'open', run: () => host.openNote(d.path) },
    { label: 'Open in a new tab', icon: 'external-link', key: '⌘↵', run: () => host.openNote(d.path, false) }];
  if (S.isKindOf(schema, d.type, S.T.project) && host.plugin.hasPlanner && host.plugin.hasPlanner()) {
    actions.push({ label: 'Open in the Planner', icon: 'folder-kanban', key: 'P', short: 'planner', run: () => host.openProject(d.path) });
  }
  if (host.plugin.hasChat && host.plugin.hasChat()) {
    const lead = host.leadName() || 'AI';
    actions.push({ label: `Ask ${lead} about it`, icon: 'sparkles', key: 'A', short: `ask ${lead}`, ai: true,
      run: () => host.openWithAi(`Nothing has touched [[${host.nameOf(d.path)}]] in a while. Read it and what links to it, and tell me in a few lines whether to pick it up, pause it or drop it. Ask me before you change anything.`, [d.path]) });
  }
  const when = dayWords(d.day);
  return {
    id: `map:${d.path}`, type: d.type, path: d.path, title: d.name, kindLine: `${label} · ${when}`,
    why: d.day == null ? `Nothing touched it lately, so it sits in the outer ring of ${area}.` : `Nothing touched it in ${d.day} days, so it sits in the outer ring of ${area}.`,
    props, actions,
    label: `${d.name}, ${label}, ${area}, ${when}`,
  };
}

/* A daily note dated after today (next Monday's): left off the circle until its day. Pure. */
function isFutureDaily(node, todayKey) {
  const base = String(node.path || '').replace(/\.md$/, '').split('/').pop();
  return D.DAILY_NOTE_RE.test(base) && base > todayKey;
}

/* The circle's model (radial-layout's input) from the attention nodes of every who (a who filter dims, it never
   moves), the drifting items and the areas of life. An item sits in its first Key Element, a Key Element's own note in
   its own sector, the rest in Not connected. Shares as the board counts them (B.areaShares). Pure. */
function radialModel({ nodes, drift, areas, schema, nameOf, range, span = null, todayKey, max = 300 }) {
  const name = nameOf || ((p) => String(p || '').replace(/\.md$/, '').split('/').pop());
  let shown = (nodes || []).filter((n) => !isFutureDaily(n, todayKey || D.todayKey()));
  const all = shown.length;
  if (shown.length > max) shown = shown.slice().sort((a, b) => (b.score - a.score) || (a.lastDay - b.lastDay) || (a.path < b.path ? -1 : 1)).slice(0, max);
  const shares = B.areaShares(shown, schema);
  const tier = B.tiers(shown);
  const where = (sector, goals, projects, self) => [sector ? name(sector) : 'Not connected']
    .concat((goals || []).filter((g) => g !== self).slice(0, 1).map(name))
    .concat((projects || []).filter((p) => p !== self).slice(0, 1).map(name)).join(' › ');
  const items = shown.map((n) => {
    const isKe = S.isKindOf(schema, n.type, S.T.keyElement);
    const kes = (n.keyElements || []).filter((k) => k && k !== n.path);
    const sector = kes[0] || (isKe ? n.path : '');
    return {
      id: n.path, path: n.path, name: n.name, type: n.type, day: Math.max(0, n.lastDay || 0), score: Number(n.score) || 0, who: n.who || 'me',
      sector, drift: false, tier: tier.get(n.path) || 'plain', keyElement: isKe,
      entity: !!n.entity || /^(goal|project|habit|person|company|topic|key-element)$/.test(String(n.type)),
      where: where(sector, n.goals, n.projects, n.path), node: n,
    };
  });
  const have = new Set(items.map((i) => i.path));
  for (const d of drift || []) {
    if (have.has(d.path) || !d.keyElement) continue;
    have.add(d.path);
    items.push({
      id: d.path, path: d.path, name: d.name, type: d.type, day: d.day == null ? 999 : Math.max(range + 1, d.day), score: 0, who: 'me', sector: d.keyElement,
      drift: true, tier: 'drift', entity: true, keyElement: false, where: where(d.keyElement, d.goal ? [d.goal] : [], [], d.path), driftItem: d,
    });
  }
  const keys = new Map();
  for (const a of areas || []) if (a && a.path) keys.set(a.path, { key: a.path, name: a.name || name(a.path), share: 0, area: a });
  for (const a of shares.areas) { if (!keys.has(a.key)) keys.set(a.key, { key: a.key, name: name(a.key), share: 0 }); keys.get(a.key).share = a.share; }
  for (const it of items) if (it.sector && !keys.has(it.sector)) keys.set(it.sector, { key: it.sector, name: name(it.sector), share: 0 });
  return { items, areas: [...keys.values()], noneShare: shares.none.share, range, span, hidden: all - shown.length };
}

/* The circle's status line. All: the share not connected (when it is half or more), the area that led, and the first
   that got none (a link to its sector; on the circle the dot is on its name, not here). With a who filter: what that
   filter shows, and that the rest stays dimmed in place. Parts for host.setStatus. Pure. */
function circleStatus(model, who, range, zeroName, onZero, onShowAll, folded = 0) {
  const days = model.span || null;
  const span = B.rangeWords(range, days);
  if (who && who !== 'all') {
    const mine = model.items.filter((i) => !i.drift && i.who === who);
    const words = who === 'together' ? 'you did with the AI' : who === 'ai' ? 'the AI did on its own' : 'you did on your own';
    const when = days ? days.when : range === 0 ? 'today' : range === 7 ? 'this week' : `in ${range} days`;
    if (!mine.length) return [{ strong: `Nothing ${words} ${when}.`, text: ' Everything stays in its place, dimmed. ' }].concat(onShowAll ? [{ text: 'Show all', link: onShowAll }] : []);
    const nc = mine.filter((i) => !i.sector).length;
    return [{ strong: `${mine.length} ${mine.length === 1 ? 'thing' : 'things'} ${words} ${when},`, text: ` ${nc ? `${nc} of them not connected to an area` : 'all of them in an area'}. Everything else stays in its place, dimmed.` }];
  }
  const busy = model.areas.filter((a) => a.share > 0).sort((a, b) => b.share - a.share);
  const parts = [];
  const notLinked = model.noneShare >= 0.5;
  if (notLinked) parts.push({ strong: `${B.pct(model.noneShare)} of ${span} went to things not connected to an area.` });
  if (busy.length) parts.push({ text: notLinked ? ` Of your areas, ${busy[0].name} got the most` : `${busy[0].name} led ${span}` });
  else if (!notLinked) parts.push({ text: days ? `Nothing ${days.when}` : range === 0 ? 'Nothing today yet' : `Nothing in ${range} days` });
  if (zeroName) {
    parts.push({ text: busy.length || !notLinked ? ', and ' : ' ' });
    parts.push({ text: zeroName, link: onZero });
    parts.push({ text: ' got none.' });
  } else if (busy.length || !notLinked) parts.push({ text: '.' });
  /* 2.16.0: a crowded circle folds what it cannot draw into a count beside each area (radial-layout foldToFit) */
  const notDrawn = (model.hidden || 0) + (folded || 0);
  if (notDrawn) parts.push({ text: ` ${notDrawn} more are not drawn${folded ? ' (counted beside their area)' : ''}; Groups shows them all.` });
  return parts;
}

/* An area with no attention, in Context. */
function areaSubject(host, area, from, range, span = null) {
  const goals = (area.goals || []).length;
  const projects = (area.goals || []).reduce((n, g) => n + g.projects.length, 0);
  return {
    id: `${from}:area:${area.path}`, type: S.T.keyElement, path: area.path, title: area.name, kindLine: 'Key Element · no attention',
    why: span ? `Nothing in this area of your life had your attention ${span.when}.` : range === 0 ? 'Nothing in this area of your life had your attention today.' : `Nothing in this area of your life had your attention in ${range} days.`,
    props: [{ k: 'Goals', v: String(goals), num: true }, { k: 'Projects', v: String(projects), num: true }],
    actions: [{ label: 'Open the Key Element', icon: 'file-text', key: '↵', short: 'open', run: () => host.openNote(area.path) }],
    label: `${area.name}, Key Element, no attention`,
  };
}

/* "2 goals · 1 project". Pure. */
function areaCounts(area) {
  const goals = (area.goals || []).length;
  const projects = (area.goals || []).reduce((n, g) => n + (g.projects || []).length, 0);
  const bits = [];
  if (goals) bits.push(`${goals} ${goals === 1 ? 'goal' : 'goals'}`);
  if (projects) bits.push(`${projects} ${projects === 1 ? 'project' : 'projects'}`);
  return bits.join(' · ') || 'no goals yet';
}

/* The who mark after a cell's day: a dot for your own work, the sparkles with the AI, the chip for the AI alone. */
function whoMark(parent, who) {
  const m = parent.createSpan('ifocus-who-mark is-' + (who || 'me'));
  if (who === W.WHO.together) setIcon(m, 'sparkles');
  else if (who === W.WHO.ai) setIcon(m, 'cpu');
  m.setAttr('aria-hidden', 'true');
  return m;
}

/* The tone of a share-bar segment: the text colour at 100, 70, 48, 34, then 24 %. Pure. */
const SEGMENT_TONES = [100, 70, 48, 34, 24];
function segmentTone(i) { return SEGMENT_TONES[Math.min(i, SEGMENT_TONES.length - 1)]; }

class MapPanel {
  constructor(host, parent) {
    this.host = host;
    this.plugin = host.plugin;
    this.root = parent.createDiv('ifocus-map');
    this.boardEl = this.root.createDiv('ifocus-board');
    this.radial = null;
    this.circle = false;
    this.expanded = new Set();
    this.folded = new Set();
    this.lastSize = null;
    /* the circle fills the pane: drawn again when the pane changes size (at most once a frame) */
    const RO = this.root.ownerDocument.defaultView && this.root.ownerDocument.defaultView.ResizeObserver;
    if (RO) {
      this.ro = new RO(() => this.resized());
      this.ro.observe(this.host.body || this.root);
    }
  }

  destroy() {
    if (this.ro) this.ro.disconnect();
    if (this.raf) { (this.root.ownerDocument.defaultView || window).cancelAnimationFrame(this.raf); this.raf = null; }
    if (this.radial) this.radial.destroy();
  }

  /* The shape the member chose on this device: 'circle' (the default) or 'groups'. */
  shape() {
    const v = this.plugin.app && this.plugin.app.loadLocalStorage ? this.plugin.app.loadLocalStorage(SHAPE_KEY) : null;
    return SHAPES.includes(v) ? v : 'circle';
  }

  setShape(v) {
    if (this.plugin.app && this.plugin.app.saveLocalStorage) this.plugin.app.saveLocalStorage(SHAPE_KEY, SHAPES.includes(v) ? v : 'circle');
  }

  /* The pane's width and height (the view's body). */
  paneSize() {
    const b = this.host.body || this.root;
    return { w: b.clientWidth || 0, h: b.clientHeight || 0 };
  }

  resized() {
    if (!this.input || this.host.tab !== 'map') return;
    /* Groups does not depend on the size: only the circle draws again */
    if (this.shape() !== 'circle') return;
    const sz = this.paneSize();
    if (!sz.w || !sz.h) return;
    const last = this.lastSize;
    if (last && Math.abs(last.w - sz.w) < 2 && Math.abs(last.h - sz.h) < 2) return;
    /* still too narrow for a circle: the list stays as it is (and keeps its scroll) */
    if (!this.circle && last && last.w < RL.NARROW && sz.w < RL.NARROW) return;
    const win = this.root.ownerDocument.defaultView || window;
    if (this.raf) return;
    this.raf = win.requestAnimationFrame(() => { this.raf = null; this.redraw(); });
  }

  /* Whether the circle is on offer here: wide enough, not a phone. */
  circleFits() {
    const phone = !!(Platform && Platform.isPhone);
    const w = this.paneSize().w;
    return !phone && (w === 0 || w >= RL.NARROW);
  }

  /* `nodes`: the filtered nodes; `allWho`: the same without the who filter (the circle dims instead, and the who line
     counts them); `areas`: every Key Element with its goals ([{ path, name, goals }]); `drift`: the goals, projects and
     habits nothing touched (gather.driftItems). */
  render(input) {
    this.input = input;
    this.lastSize = this.paneSize();
    const want = this.shape() === 'circle' && this.circleFits();
    /* the circle's frame first, so the stage has its size when the circle measures it */
    const frame = (on) => {
      this.circle = on;
      this.root.toggleClass('is-circle', on);
      if (this.host.body) this.host.body.toggleClass('is-circle', on);
      this.boardEl.toggleClass('is-hidden', on);
      if (this.radial) this.radial.root.toggleClass('is-hidden', !on);
    };
    frame(want);
    const drawn = want && this.renderCircle(input);
    if (!drawn) {
      frame(false);
      if (this.radial) this.radial.suspend();
      this.renderBoard(input);
      /* Circle is chosen but the pane is too small for it: say so, so the control and the view never disagree */
      if (want && (input.allWho || input.nodes || []).length) this.host.statusEl.createSpan({ cls: 'ifocus-status-note', text: ' The circle needs a wider pane, so this is Groups.' });
    }
  }

  /* The circle. False when it cannot be drawn here (nothing to show, or the pane is too small even at 85 %). */
  renderCircle(input) {
    const host = this.host;
    const { allWho, nodes, filters, areas, drift } = input;
    const schema = this.plugin.schema || null;
    const now = new Date();
    const model = radialModel({ nodes: allWho || nodes, drift: drift || [], areas, schema, nameOf: (p) => host.nameOf(p), range: filters.range, span: filters.span || null, todayKey: D.todayKey(now) });
    if (!model.items.length) return false;
    if (!this.radial) this.radial = new RadialMap(host, this.root);
    this.radial.root.removeClass('is-hidden');
    this.boardEl.empty();
    const zero = model.areas.filter((a) => !(a.share > 0));
    const marker = zero.length ? zero[0].key : null;
    const sel = host.selected && host.selected.map;
    const selPath = sel && sel.startsWith('map:') ? sel.slice(4) : null;
    const areaOf = new Map((areas || []).map((a) => [a.path, a]));
    const ok = this.radial.render({
      model, marker,
      state: { who: filters.who, sel: selPath },
      subjectOf: (it) => (it.drift ? driftSubject(host, it.driftItem) : nodeSubject(host, it.node, { now, from: 'map', circle: true, range: filters.range, span: filters.span || null })),
      areaSubjectOf: (key) => (areaOf.get(key) ? areaSubject(host, areaOf.get(key), 'map', filters.range, filters.span || null) : null),
    });
    if (!ok) return false;
    const folded = this.radial.geom ? this.radial.geom.folded || 0 : 0;
    host.setStatus(circleStatus(model, filters.who, filters.range, zero.length ? zero[0].name : null, () => this.radial.selectArea(zero[0].key), () => host.setFilters({ who: 'all' }), folded));
    /* the first selection: the most attended item that is not a daily note, a person, a scratch note or a Key Element,
       so the keys work at once and Context never opens on a nudge to link a daily note */
    if (!host.items.some((x) => x.id === sel)) {
      const skip = /^(daily|person|file|scratchpad|handwriting|key-element)$/;
      const top = model.items.filter((i) => !i.drift && !skip.test(String(i.type)) && !/^\d{4}-\d{2}-\d{2}$/.test(String(i.path).split('/').pop().replace(/\.md$/, ''))
        && host.items.some((x) => x.id === 'map:' + i.path)).sort(RL.byAttention)[0];
      if (top) { host.selected.map = 'map:' + top.path; }
    }
    return true;
  }

  /* ---- what the view asks of the circle (undefined: the board, the view's own walk) ---- */

  onSelected(it) { if (this.circle && this.radial) this.radial.onSelected(it); }

  /* The view showed another tab: nothing of the Map's may float on (2.14.0). */
  hidden() { if (this.radial) this.radial.suspend(); }

  moveKey(key) { return this.circle && this.radial ? this.radial.moveKey(key, this.host.selected.map) : undefined; }

  areaKey(dir) { return this.circle && this.radial ? this.radial.areaKey(dir, this.host.selected.map) : undefined; }

  /* Esc: the page preview, else the card. True when one closed. */
  closeCard() { if (!this.circle || !this.radial) return false; const p = this.radial.closePreview(); const c = this.radial.hideCard(); return p || c; }

  liveText(it) { return this.circle && this.radial ? this.radial.liveText(it) : null; }

  /* ---- the board (Groups) ---- */

  renderBoard(input) {
    const { nodes, allWho, filters, areas } = input;
    const host = this.host;
    const schema = this.plugin.schema || null;
    const root = this.boardEl;
    root.empty();
    const shares = B.areaShares(nodes, schema);
    const named = shares.areas.map((a) => Object.assign(a, { name: host.nameOf(a.key) }));
    const busy = new Set(named.map((a) => a.key));
    const zero = (areas || []).filter((a) => a.path && !busy.has(a.path));
    const status = B.mapStatus(named, zero.map((z) => z.name), filters.range, filters.who, shares.none.share, filters.span || null);
    const parts = [{ text: status.lead + ' ' }];
    if (status.none) {
      parts.push({ marker: true });
      parts.push({ text: status.none, link: () => this.selectArea(zero[0].path) });
      parts.push({ text: status.more ? ` and ${status.more} more got none.` : ' got none.' });
    }
    host.setStatus(parts);

    const tier = B.tiers(nodes);
    const now = new Date();

    if (named.length + (shares.none.nodes.length ? 1 : 0) > 1) {
      const bar = root.createDiv('ifocus-share');
      bar.setAttr('role', 'img');
      UI.srName(bar, 'Share of recorded activity by area: ' + named.map((a) => `${a.name} ${B.pct(a.share)}`).join(', '));
      const segs = named.filter((a) => a.share > 0).map((a) => ({ share: a.share }));
      if (shares.none.share > 0) segs.push({ share: shares.none.share, none: true });
      segs.forEach((s, i) => {
        const seg = bar.createSpan('ifocus-share-seg' + (s.none ? ' is-none' : ''));
        seg.style.flexGrow = String(Math.max(0.01, s.share));
        seg.style.setProperty('--tone', String(segmentTone(i)) + '%');
      });
      const legend = root.createDiv('ifocus-legend');
      for (const a of named) {
        const b = legend.createEl('button', { cls: 'ifocus-legend-item' });
        b.createSpan({ text: a.name + ' ' });
        b.createSpan({ cls: 'ifocus-legend-num', text: B.pct(a.share) });
        b.addEventListener('click', () => this.selectFirstIn(a.key));
      }
      if (shares.none.nodes.length) {
        const b = legend.createEl('button', { cls: 'ifocus-legend-item' });
        b.createSpan({ text: 'Not connected ' });
        b.createSpan({ cls: 'ifocus-legend-num', text: B.pct(shares.none.share) });
        b.addEventListener('click', () => this.selectFirstIn(''));
      }
      for (const z of zero.slice(0, 3)) {
        const b = legend.createEl('button', { cls: 'ifocus-legend-item' });
        b.createSpan({ text: z.name + ' ' });
        b.createSpan({ cls: 'ifocus-legend-num', text: '0' });
        b.addEventListener('click', () => this.selectArea(z.path));
      }
    }

    /* who did the work, counted over what the other filters show */
    const wc = B.whoCounts(allWho || nodes);
    if ((allWho || nodes).length) {
      const line = root.createDiv('ifocus-wholine');
      const part = (who, words, n) => {
        const b = line.createEl('button', { cls: 'ifocus-wholine-item' + (filters.who === who ? ' is-on' : '') });
        b.setAttr('aria-pressed', String(filters.who === who));
        whoMark(b, who);
        b.createSpan({ text: `${words} ` });
        b.createSpan({ cls: 'ifocus-legend-num', text: String(n) });
        b.addEventListener('click', () => host.setFilters({ who: filters.who === who ? 'all' : who }));
      };
      part('me', 'You', wc.me);
      part('together', 'With AI', wc.together);
      part('ai', 'AI only', wc.ai);
    }

    if (!nodes.length) {
      const empty = root.createDiv('ik-empty ifocus-empty');
      empty.createDiv({ cls: 'ifocus-empty-line', text: input.emptyText || 'Your map fills as you work.' });
    }

    for (const a of named) this.section(a.key, a.name, `${B.pct(a.share)} · ${a.nodes.length}`, a.nodes, tier, now);
    if (shares.none.nodes.length) this.section('', 'Not connected', `${B.pct(shares.none.share)} · ${shares.none.nodes.length}`, shares.none.nodes, tier, now, 'Link these to an area so they count.');

    if (zero.length) {
      const z = root.createDiv('ifocus-zero');
      const when = filters.span ? filters.span.when : filters.range === 0 ? 'today' : `in ${filters.range} days`;
      z.createDiv({ cls: 'ifocus-zero-label', text: filters.who === 'ai' ? `Nothing by the AI alone ${when}` : `No attention ${when}` });
      const list = z.createDiv('ifocus-rows');
      list.setAttr('role', 'listbox');
      UI.srName(list, 'No attention');
      for (const area of zero) {
        const row = list.createDiv('ifocus-drow');
        host.badge(row, S.T.keyElement, 20, 'quiet', area.path);
        row.createSpan({ cls: 'ifocus-drow-title', text: area.name });
        row.createSpan({ cls: 'ik-row__meta ifocus-meta', text: areaCounts(area) });
        host.addItem(row, areaSubject(host, area, 'map', filters.range, filters.span || null));
      }
    }
  }

  section(key, name, count, nodes, tier, now, sub) {
    const host = this.host;
    const sec = this.boardEl.createDiv('ifocus-sec');
    sec.dataset.area = key;
    const folded = this.folded.has(key);
    const head = sec.createEl('button', { cls: 'ik-group ifocus-group' });
    head.setAttr('aria-expanded', String(!folded));
    const caret = head.createSpan('ifocus-caret' + (folded ? ' is-folded' : ''));
    setIcon(caret, 'chevron-down');
    if (key) host.badge(head, S.T.keyElement, 20, null, key);
    else host.badge(head, '', 20);
    head.createSpan({ cls: 'ifocus-group-name', text: name });
    head.createSpan({ cls: 'ct', text: count });
    head.addEventListener('click', () => { if (folded) this.folded.delete(key); else this.folded.add(key); this.redraw(); });
    if (folded) return;
    if (sub) sec.createDiv({ cls: 'ifocus-sec-sub', text: sub });
    const ordered = nodes.slice().sort((a, b) => (b.score || 0) - (a.score || 0) || a.lastDay - b.lastDay);
    const whole = this.expanded.has(key) || ordered.length <= B.AREA_SHOWN + 1;
    const grid = sec.createDiv('ifocus-cells');
    grid.setAttr('role', 'listbox');
    UI.srName(grid, `${name}, ${nodes.length} ${nodes.length === 1 ? 'item' : 'items'}`);
    for (const n of whole ? ordered : ordered.slice(0, B.AREA_SHOWN)) {
      const cell = grid.createDiv('ifocus-cell is-' + (tier.get(n.path) || 'plain'));
      host.badge(cell, n.type, 20, tier.get(n.path) === 'plain' ? null : tier.get(n.path), n.path);
      cell.createSpan({ cls: 'ifocus-cell-name', text: n.name });
      cell.createSpan({ cls: 'ifocus-cell-day', text: B.dayWord(n.lastDay, now) });
      whoMark(cell, n.who);
      host.addItem(cell, nodeSubject(host, n, { now, from: 'map' }));
    }
    if (!whole) {
      const more = sec.createEl('button', { cls: 'ifocus-more', text: `${ordered.length - B.AREA_SHOWN} more` });
      more.addEventListener('click', () => { this.expanded.add(key); this.redraw(); });
    }
  }

  redraw() {
    /* the keyboard keeps its place: when the focus was in the view, the selection takes it back */
    const doc = this.root.ownerDocument;
    const a = doc.activeElement;
    if (a && a.classList && a.classList.contains('ifocus-item') && this.host.contentEl && this.host.contentEl.contains(a)) this.host.keepFocus = true;
    this.host.resetItems();
    this.render(this.input);
    this.host.settleSelection();
  }

  selectFirstIn(key) {
    const sec = [...this.boardEl.querySelectorAll('.ifocus-sec')].find((s) => s.dataset.area === key);
    const first = sec && sec.querySelector('.ifocus-item');
    if (first) { this.host.select(first.dataset.id, true); first.scrollIntoView({ block: 'nearest' }); }
  }

  selectArea(path) {
    const id = `map:area:${path}`;
    this.host.select(id, true);
  }
}

module.exports = { MapPanel, nodeSubject, areaSubject, areaCounts, segmentTone, SEGMENT_TONES, whoMark, driftSubject, radialModel, circleStatus, dayBoxes, signalSections, isFutureDaily, SHAPE_KEY, SHAPES, SHAPE_LABEL };
};

/* ===== src/nav.js ===== */
__focusModules["nav"] = function (module, exports, require) {
/* THE APP NAVIGATION'S HOME AND INBOX (2.5.1, ICOR-67; the Inbox its own page since 2.8.0): ICOR Interface draws an
 * App navigation in the left sidebar. Its first row, Home, is Focus on Today (Focus has no row of its own: Home is
 * Focus). Its Inbox row opens Focus's Inbox view, a page of its own (view type `icor-focus-inbox`): up to 2.7.0 it
 * opened Today, where the Inbox card is, and to the person that was Home, not the Inbox.
 *
 * Given through the ICOR kit's nav contract (kit 1.6.0): `api.navItem(place)`. Two fields beside the contract's:
 *   meta / metaLabel  the Inbox row's count: the Inbox number (2.14.2, plugin.inboxCounts().total, the same number
 *                     Today's Inbox row and the Inbox view show: the files waiting in the Inbox folder and its
 *                     subfolders, the daily notes' lines not carried on, the sources not read, minus what was set
 *                     aside with "Nothing to do"); Interface 1.8.3 shows it instead of counting the folder itself
 *   viewType          the view type that means "this place is in front", so Interface highlights the right row
 * Pure apart from the functions it is handed. */


const HOME_VIEW = 'icor-focus-view';
const INBOX_VIEW = 'icor-focus-inbox';

/* The nav item for a place ('home', 'inbox'); null for any other place.
 *   do.open(view)          opens Focus on a view (Home)
 *   do.openInbox(newTab)   opens the Inbox view
 *   do.inboxCount()        the Inbox row's count
 * A plain function for `do` is taken as `open` (2.5.1's signature). */
function navItem(place, does) {
  const d = typeof does === 'function' ? { open: does } : (does || {});
  if (place === 'home' || place === undefined || place === null) return { metaLabel: 'Focus on Today', viewType: HOME_VIEW, open: () => d.open('today') };
  if (place === 'inbox') {
    let n = 0;
    let raw = null;
    try { raw = d.inboxCount ? d.inboxCount() : 0; n = Number(raw) || 0; } catch (e) { n = 0; }
    const meta = n > 0 ? String(n) : '';
    /* null: not worked out yet (2.14.2): say nothing rather than "Nothing waiting" */
    const label = n > 0 ? `${n} in the inbox` : (raw === null ? '' : 'Nothing waiting in the inbox');
    return {
      meta, metaLabel: label, viewType: INBOX_VIEW,
      open: (newTab) => (d.openInbox ? d.openInbox(!!newTab) : d.open('today')),
    };
  }
  return null;
}

module.exports = { navItem, HOME_VIEW, INBOX_VIEW };
};

/* ===== src/needs.js ===== */
__focusModules["needs"] = function (module, exports, require) {
/* WHAT NEEDS YOU (2.0.0): the one line at the top of Today.
 *
 * "Everything is under control", or "3 things need you" and those things:
 *   - a started project with overdue tasks, with no next task (no open task
 *     at all), with no goal, or untouched for 14 days;
 *   - tasks that are overdue and belong to no project;
 *   - an Inbox that has overflowed (10 or more items still open).
 * Drafts, paused, finished and dropped projects never need you: only a
 * started one does. One line per project, however many reasons it has. Pure,
 * so the gates can test every rule. */


const S = require('./schema');
const D = require('./dates');
const { linkTextsOf } = require('./life');

const UNTOUCHED_DAYS = 14;
const INBOX_OVERFLOW = 10;

/* Projects as the Planner's api.projects() gives them, from the files when
 * the Planner is off: { path, title, status, goal, keyElements, openTasks,
 * overdueTasks, nextTask, lastActivity (ms) }.
 *   projects: [{ path, title, frontmatter, mtime }]
 *   tasks:    [{ path, frontmatter, mtime, project }] (project: its path or null) */
function projectsFromFiles({ projects, tasks, today, resolveGoal }) {
  return projects.map((p) => {
    const mine = tasks.filter((t) => t.project === p.path);
    const states = mine.map((t) => ({ t, st: S.taskStateOf(t.frontmatter, today) }));
    const open = states.filter((x) => !x.st.done);
    const overdue = open.filter((x) => x.st.overdue);
    const next = open.slice().sort((a, b) => String(a.st.plannedDay || a.st.due || '9999').localeCompare(String(b.st.plannedDay || b.st.due || '9999')))[0];
    const goalRaw = p.frontmatter && p.frontmatter.goal;
    const goal = resolveGoal ? resolveGoal(goalRaw, p.path) : (linkTextsOf(goalRaw)[0] || null);
    return {
      path: p.path,
      title: p.title,
      status: S.projectStatusOf(p.frontmatter),
      goal: goal || null,
      keyElements: [],
      openTasks: open.length,
      overdueTasks: overdue.length,
      nextTask: next ? { path: next.t.path, title: next.st.title || next.t.path.split('/').pop().replace(/\.md$/, ''), plannedDay: next.st.plannedDay } : null,
      lastActivity: Math.max(p.mtime || 0, ...mine.map((t) => t.mtime || 0)) || null,
    };
  });
}

/* Milliseconds or an ISO string, as a day index from now, or null. */
function activityDay(v, now) {
  if (v == null) return null;
  const ms = typeof v === 'number' ? v : Date.parse(v);
  if (!Number.isFinite(ms) || ms <= 0) return null;
  return D.dayIndexOfMtime(ms, now);
}

/* Why one project needs you: a list of short reasons, empty when it does not.
 * `tasksKnown` false (ICOR Planner off): Focus can't tell whether a project
 * has a next task, so "no next task" is never said (R3-15). */
function projectReasons(p, now, touchedDay, { tasksKnown = true } = {}) {
  if (S.projectStatusOf({ status: p.status }) !== S.PROJECT_STATUS.active) return [];
  const out = [];
  if (p.overdueTasks > 0) out.push(p.overdueTasks === 1 ? '1 overdue task' : `${p.overdueTasks} overdue tasks`);
  if (tasksKnown && !(p.openTasks > 0)) out.push('no next task');
  if (!p.goal) out.push('no goal');
  const days = [activityDay(p.lastActivity, now), touchedDay].filter((d) => d != null && d >= 0);
  const recent = days.length ? Math.min(...days) : null;
  if (recent == null || recent >= UNTOUCHED_DAYS) out.push(recent == null ? 'not touched lately' : `untouched for ${recent} days`);
  return out;
}

/* Everything that needs you, most urgent first.
 *   projects:     as projectsFromFiles / the Planner's api.projects()
 *   looseOverdue: overdue tasks that belong to no project ([{ path, title }])
 *   inbox:        { open } or null
 *   touched:      Map<projectPath, dayIndex> from the attention model
 *   tasksKnown:   false when the projects' tasks are not known (ICOR Planner off) */
function needsYou({ projects = [], looseOverdue = [], inbox = null, now, touched = new Map(), tasksKnown = true } = {}) {
  const items = [];
  for (const p of projects) {
    const reasons = projectReasons(p, now, touched.get(p.path), { tasksKnown });
    if (!reasons.length) continue;
    const weight = (p.overdueTasks > 0 ? 100 : 0) + (reasons.includes('no next task') ? 10 : 0) + reasons.length;
    items.push({ kind: 'project', path: p.path, title: p.title, reasons, weight });
  }
  if (looseOverdue.length) {
    items.push({
      kind: 'overdue', path: null, weight: 90 + looseOverdue.length,
      title: looseOverdue.length === 1 ? '1 overdue task' : `${looseOverdue.length} overdue tasks`,
      reasons: ['not in a project'], tasks: looseOverdue.slice(0, 5),
    });
  }
  if (inbox && inbox.open >= INBOX_OVERFLOW) {
    items.push({ kind: 'inbox', path: null, title: `${inbox.open} things wait in your Inbox`, reasons: ['still to process'], weight: 50 + inbox.open / 10 });
  }
  return items.sort((a, b) => b.weight - a.weight || String(a.title).localeCompare(String(b.title)));
}

/* The status line: the one thing Today says first. */
function statusLine(items) {
  const n = (items || []).length;
  if (!n) return 'Everything is under control';
  return n === 1 ? '1 thing needs you' : `${n} things need you`;
}

/* What Today says when nothing needs you: only what Focus could check (2.2.1, R3-18).
 * With every core plugin there: "Everything is under control". With one off,
 * "Nothing else needs you" and a subline naming only the checks it made:
 * without ICOR Planner nothing about tasks or next steps.
 *   tasksKnown:  the projects' tasks came from ICOR Planner
 *   coreMissing: how many core plugins are off */
function calmStatus({ tasksKnown = true, coreMissing = 0 } = {}) {
  const complete = tasksKnown && !coreMissing;
  return {
    line: complete ? 'Everything is under control' : 'Nothing else needs you',
    sub: tasksKnown
      ? 'No overdue tasks, every started project has a next step, and your Inbox is in hand.'
      : 'Your Inbox is in hand, and every started project has a goal and recent work.',
  };
}

module.exports = { UNTOUCHED_DAYS, INBOX_OVERFLOW, projectsFromFiles, activityDay, projectReasons, needsYou, statusLine, calmStatus };
};

/* ===== src/plugin.js ===== */
__focusModules["plugin"] = function (module, exports, require) {
/* ICOR Focus 2.0.0: the suite's front page.
 *
 * Today ("is everything under control?"), the attention map (grouped by the
 * member's life, projects first-class, who did the work) and the attention
 * list (most important first, fading downwards, grouped, filtered and saved
 * as views). Focus reads the vault's files and `type` properties, and uses
 * the other ICOR plugins' APIs when they are there; it needs none of them.
 *
 * Hand-written CommonJS in src/, joined into main.js by scripts/build.mjs
 * (no dependencies). INKLINE visual grammar, INKLINER-calm. */


/* global IcorKit: the ICOR kit, at the top of main.js (the vault's schema, folders, colours, daily notes) */
const { Plugin, Notice, Menu, debounce, normalizePath, FuzzySuggestModal } = require('obsidian');

/* A project status by shape in its picker (3.0.2), the shapes Context draws: Draft dashed, Started part drawn, Paused,
   Finished ticked, Dropped struck through. */
const PROJECT_STATUS_ICON = { draft: 'circle-dashed', active: 'circle-dot', paused: 'circle-pause', done: 'circle-check', dropped: 'circle-slash' };

/* Where a picker opens (3.0.2): under an element, at { x, y }, or near the top middle of the window. Pure but for the
   element's rectangle. */
function anchorOf(at) {
  if (at && typeof at.getBoundingClientRect === 'function') { const r = at.getBoundingClientRect(); return { x: r.left, y: r.bottom + 4 }; }
  if (at && Number.isFinite(at.x) && Number.isFinite(at.y)) return { x: at.x, y: at.y };
  const w = typeof window !== 'undefined' ? window : null;
  return { x: w ? Math.round(w.innerWidth / 2) : 0, y: w ? Math.round(w.innerHeight / 3) : 0 };
}
const S = require('./schema');
const D = require('./dates');
const W = require('./who');
const A = require('./attention');
const V = require('./views');
const G = require('./gather');
const N = require('./needs');
const I = require('./inbox');
const L = require('./life');
const M = require('./map');
const RL = require('./radial-layout');
const Radial = require('./radial');
const B = require('./board');
const Glyphs = require('./glyphs');
const Context = require('./context');
const T = require('./today');
const UI = require('./ui');
const Words = require('./words');
const Core = require('./core');
const Kinds = require('./kinds');
const List = require('./list');
const Suite = require('./suite');
const { FocusView, FocusInboxView, VIEW_TYPE_FOCUS, VIEW_TYPE_INBOX, TABS, pageTitle, footHints, primaryAction } = require('./view');
const Intake = require('./intake');
const Nav = require('./nav');
const InboxPanelMod = require('./intakepanel');
const Settings = require('./settings');
const Side = require('./side');
const P = require('./process');
const { LiveIndex, pickDaily } = require('./live');

const DEFAULT_SETTINGS = {
  windowDays: 7,            // the range; the same value as filters.range
  excludeFolders: ['10 Files'],
  includeReadmes: false,
  includeSystemFiles: false,
  showLinks: true,
  entitiesOnly: false,      // up to 1.2.0; now filters.myLife
  halfLifeDays: 3,
  countFileEdits: true,
  showList: true,           // up to 1.2.0 (the list beside the map)
  listCount: 10,            // up to 1.2.0
  nodeSpacing: 26,
  ringPull: 1,
  labelMode: 'fade',
  labelFadeZoom: 0.55,
  opens: {},                // FROZEN as of v0.5.3, read-only (see mergeOpens)
  view: 'today',            // the last view shown: today, map or list
  filters: null,            // the map's and the list's filters (views.normaliseFilters)
  cards: null,              // Today's card layout (today.normaliseLayout)
  views: null,              // 2.1.0: the saved views (views.normaliseViews); null = the two starting ones
  processSkipped: {},       // 2.6.0: the daily side's To process lines set aside ("Nothing to do"), { day: [line] }
  sideFolds: {},            // 2.6.0: the daily side's group folds (To process, This quarter), { id: { open, day } }
  inboxSkipped: {},         // 2.8.0: the Inbox view's files set aside ("Nothing to do"), { path: day }; never in the note
};

/* 2.16.0: how often the live index is checked against the vault, in idle time */
const RECONCILE_MS = 3 * 60 * 1000;

/* 2.16.2: the warm-up after the start. A slice runs in an idle period with at least WARM_ROOM_MS left in it (an idle
   period lasts up to 50 ms), or when WARM_WAIT_MS have gone by without one. */
const WARM_ROOM_MS = 30;
const WARM_WAIT_MS = 20000;
/* the start's first minute, the quiet a change waits for, and how many times the model is built again in it */
const WARM_SETTLE_MS = 60 * 1000;
const WARM_QUIET_MS = 3000;
const WARM_AGAIN = 3;

/* This device's own opens log (App.loadLocalStorage, vault-scoped, never synced). */
const OPENS_STORAGE_KEY = 'icor-for-life-focus:opens';

class SavedViewModal extends FuzzySuggestModal {
  constructor(app, views, onPick) {
    super(app);
    this.views = views;
    this.onPick = onPick;
    this.setPlaceholder('Open a saved Focus view');
  }
  getItems() { return this.views; }
  getItemText(v) { return `${this.views.indexOf(v) + 1}  ${v.name}`; }
  onChooseItem(v) { this.onPick(v); }
}

/** Breaking changes, oldest first (ICOR kit 1.12.0, the update guard): each says what changes in plain words, names the
 *  files its migration touches (only those are backed up) and migrates only after the person's Continue. Empty: no
 *  release has broken anything yet. */
const BREAKING_CHANGES = [];

class IcorFocusPlugin extends Plugin {
  async onload() {
    // 2.15.0: the update guard (ICOR kit 1.12.0), first: a breaking update tells what changes, backs up and waits for
    // an OK before it touches a note. While this.guard.waiting, keep the old behaviour.
    this.guard = IcorKit.updateGuard(this, { changes: BREAKING_CHANGES, views: [VIEW_TYPE_FOCUS, VIEW_TYPE_INBOX] });
    await this.guard.check();
    await this.loadSettings();
    this.deviceOpens = this.app.loadLocalStorage(OPENS_STORAGE_KEY) || {};
    this.schema = null;
    /* The kit reads the schema again the moment it is written, made, moved or deleted, while Focus is on. */
    this.kit = IcorKit.kitFor(this.app, this);
    this.views = V.defaultViews();
    this.texts = new Map();
    /* plugin ids to treat as off (the qualification run's "without" checks) */
    this.without = new Set();
    this.registerView(VIEW_TYPE_FOCUS, (leaf) => new FocusView(leaf, this));
    this.registerView(VIEW_TYPE_INBOX, (leaf) => new FocusInboxView(leaf, this));

    this.addCommand({ id: 'open-focus', name: 'Open Focus', callback: () => this.openFocus() });
    for (const t of TABS) {
      this.addCommand({ id: `open-focus-${t.id}`, name: `Open Focus: ${t.label}`, callback: () => this.openFocus(t.id) });
    }
    /* 2.8.0: the Inbox, a page of its own (no default key) */
    this.addCommand({ id: 'open-inbox', name: 'Open the Inbox', callback: () => this.openInbox() });
    this.addCommand({ id: 'save-focus-view', name: 'Save the Focus filters as a view', callback: () => this.withView((v) => v.saveView()) });
    this.addCommand({
      id: 'open-saved-focus-view', name: 'Open a saved Focus view',
      callback: () => new SavedViewModal(this.app, this.views, (v) => this.openFocus('list', v.id)).open(),
    });
    /* The entry point is Obsidian's own ribbon, so a member can reorder or
       hide it. Same words and same function as the command. */
    this.addRibbonIcon('focus', 'Open Focus', () => this.openFocus());
    this.addSettingTab(new Settings.IcorFocusSettingTab(this.app, this));

    if (typeof this.registerHoverLinkSource === 'function') {
      this.registerHoverLinkSource('icor-focus', { display: 'ICOR Focus', defaultMod: false });
    }

    /* opens log: this device's own, local storage, never data.json */
    this.registerEvent(this.app.workspace.on('file-open', (f) => {
      if (!f || f.extension !== 'md') return;
      const key = D.todayKey();
      const o = this.deviceOpens;
      if (!o[f.path]) o[f.path] = {};
      o[f.path][key] = (o[f.path][key] || 0) + 1;
      this.opensGen = (this.opensGen || 0) + 1;
      this.pruneOpens();
      this.saveSoon();
    }));

    /* 2.16.0 (ICOR-83): the live index (src/live.js) hears every change once; the open Focus views draw again after
       any of them, the Inbox number is worked out again only after one it reads (a file made, moved or deleted, a
       note's properties, a daily note before today, a file in the Inbox). A body edit of today's daily note leaves it. */
    this.live = new LiveIndex(this.app, {
      dateOf: (p) => this.dailyDateOf(p),
      dailyKey: () => this.dailyKey(),
      inboxFolder: () => this.inboxFolderKept(),
      today: () => D.todayKey(),
      timeMatters: (p, type) => S.isKindOf(this.schema || null, type, S.T.source),
    }).watch(this);
    this.watchTexts();
    const viewsSoon = debounce(() => this.refreshViews(), 900, true);
    const inboxSoon = debounce(() => this.inboxMoved(), 900, true);
    this.register(this.live.onChange((w) => {
      if (w.struct || w.meta || w.pastDaily || w.inbox) inboxSoon();
      viewsSoon();
    }));
    /* the safety net: every few minutes, in idle time, the live index is checked against the vault (src/live.js) */
    this.registerInterval(window.setInterval(() => this.reconcileSoon(), RECONCILE_MS));
    /* ICOR Planner's own changes (a task done, a week note): its answers moved even where no note of Focus's did */
    this.registerEvent(this.app.workspace.on('icor-planner:changed', () => { this.plannerTick = (this.plannerTick || 0) + 1; }));

    /* A new day while Obsidian stays open (2.2.6, R3-43): every Focus view is drawn again on the new today. */
    this.dayShown = D.todayKey();
    this.watchDay();

    this.app.workspace.onLayoutReady(() => this.adoptDefaults());
    /* 2.7.0: a Focus tab still asleep after a reload or an update says "Focus", not "icor-focus-view". */
    this.app.workspace.onLayoutReady(() => IcorKit.nameSleepingTabs(this.app, { [VIEW_TYPE_FOCUS]: { title: 'Focus', icon: 'focus' }, [VIEW_TYPE_INBOX]: { title: 'Inbox', icon: 'inbox' } }));
    this.app.workspace.onLayoutReady(() => {
      Promise.all([this.loadSchema(), this.loadViews()]).then(() => { this.refreshViews(); this.warmSoon(); });
      /* 2.16.0 (review): a new schema moves the Inbox (its folder, the carry tags, the system folders) and the side */
      this.register(this.kit.onChange(() => { this.loadSchema().then(() => { this.inboxMoved(); this.refreshViews(); if (this.side) this.side.refresh(); }); }));
      /* the index may have been built before Obsidian's metadata had loaded every note: checked once it has */
      let first = true;
      const once = this.app.metadataCache.on('resolved', () => { if (first && this.reconcileSoon()) first = false; });
      this.registerEvent(once);
    });

    this.saveSoon = debounce(() => this.saveDeviceOpens(), 4000, true);

    /* 2.6.0: To process and This quarter in the daily page's side (the kit's dailySide). Never takes Focus down. */
    try {
      this.side = new Side.FocusSide(this);
      this.side.start();
    } catch (e) { console.warn('ICOR Focus: the daily page\'s side could not start', e); }

    /* 2.9.0 (ICOR-71): the selected item in the right sidebar's Context tab (the kit's Context; Focus hosts it only when
       ICOR Objects does not). Never takes Focus down. */
    try {
      this.context = new Context.FocusContext(this);
      this.context.start();
    } catch (e) { console.warn('ICOR Focus: Context could not start', e); this.context = null; }

    /* The door in for the other plugins and the AI. */
    this.api = Object.freeze({
      version: (this.manifest && this.manifest.version) || '2',
      open: (view, savedView) => this.openFocus(view, savedView),
      captureFocus: () => {
        const quarter = this.side?.quarterHead?.(D.todayKey()) || {};
        const areas = this.live?.filesOf(this.schema, S.T.keyElement) || [];
        const excluded = this.excluded();
        return {
          topics: quarter.topics || [],
          goals: (quarter.goals || []).map(({ name, path }) => ({ name, path })),
          areas: areas.filter((f) => !excluded || !excluded(f.path)).map((f) => ({ name: f.basename, path: f.path })),
        };
      },
      inboxSelection: () => {
        const view = this.app.workspace.activeLeaf?.view;
        if (view?.getViewType?.() !== VIEW_TYPE_INBOX) return null;
        const item = view.currentSubject();
        if (!item) return null;
        const allowed = ['open', 'file', 'process', 'carry-task', 'carry-note', 'carry-source', 'queue'];
        return { title: item.title, actions: item.actions.filter((a) => allowed.includes(a.id)).map((a) => ({
          label: a.label, id: a.id, run: () => {
            if (view !== this.app.workspace.activeLeaf?.view || view.currentSubject()?.id !== item.id) {
              new Notice('The selection changed. Choose the item again.');
              return;
            }
            return a.run();
          },
        })) };
      },
      attention: () => (this.lastPayload ? JSON.parse(JSON.stringify(this.lastPayload)) : null),
      views: () => this.views.map((v) => ({ id: v.id, name: v.name, pinned: v.pinned, filters: Object.assign({}, v.filters) })),
      /* 2.5.1 (ICOR-67): Home and the Inbox in ICOR Interface's App navigation (src/nav.js) */
      /* 2.8.0: the Inbox row opens the Inbox view, with its count and its view type */
      navItem: (place) => Nav.navItem(place, { open: (view) => this.openFocus(view), openInbox: (newTab) => this.openInbox(newTab), inboxCount: () => this.navInboxCount() }),
    });
  }

  /* ---- the vault ---- */

  /* The vault's schema, through the kit; null in a vault without one (plain names, neutral colours). */
  async loadSchema() {
    const kit = this.kit || (this.kit = IcorKit.kitFor(this.app));
    try { await kit.load(); } catch (e) { console.warn('ICOR Focus: the schema could not be read', e); }
    this.schema = kit.source() === 'built in' ? null : kit.schema();
  }

  /* Where the daily notes are (the kit: Obsidian's Daily notes setting, then the schema, then the older names), or
     null when that folder is not in the vault: the daily notes are then found wherever they are. */
  dailyFolder() {
    const d = this.kit.dailyFolder();
    return d && this.app.vault.getAbstractFileByPath && this.app.vault.getAbstractFileByPath(d) ? d : null;
  }

  /* THE SAVED VIEWS LIVE IN THE PLUGIN'S SETTINGS (2.1.0), data.json, which
     Obsidian Sync carries to the phone with "community plugin settings". Up to
     2.0.0 they were in .icor-for-life/icor-for-life-focus/views.json, a dot
     folder Sync leaves out: that file is read once, into the settings, and
     never written again. */
  async loadViews() {
    if (Array.isArray(this.settings.views)) { this.views = V.normaliseViews({ views: this.settings.views }).views; return; }
    const old = await V.readOldViews(this.app.vault && this.app.vault.adapter);
    if (!old) { this.views = V.defaultViews(); return; }
    this.views = old.views;
    this.settings.views = this.views;
    await this.saveSettings();
  }

  async setViews(views) {
    this.views = V.normaliseViews({ views }).views;
    this.settings.views = this.views;
    await this.saveSettings();
    this.refreshViews(true);
  }

  /* data.json changed on disk (Obsidian Sync brought another device's views or layout): take it. */
  async onExternalSettingsChange() {
    await this.loadSettings();
    if (Array.isArray(this.settings.views)) this.views = V.normaliseViews({ views: this.settings.views }).views;
    this.inboxMoved();
    this.refreshViews(true);
  }

  frontmatterOfPath(path) {
    if (typeof path !== 'string') return null;
    const f = path && this.app.vault.getAbstractFileByPath ? this.app.vault.getAbstractFileByPath(path) : null;
    return f ? A.frontmatterOf(this.app, f) : null;
  }

  /* What a note is called in Focus: a task's title, a journal entry's title, a highlight's quote, else its name. */
  displayNameOf(path) {
    if (typeof path !== 'string') path = '';
    const f = path && this.app.vault.getAbstractFileByPath ? this.app.vault.getAbstractFileByPath(path) : null;
    const basename = String(path || '').replace(/\.md$/, '').split('/').pop();
    if (!f) return basename;
    return Words.displayName(this.schema || null, { basename, frontmatter: A.frontmatterOf(this.app, f) || {}, heading: A.headingOf(this.app, f) });
  }

  /* A note's text, read once per change. */
  async readText(file) {
    const mtime = file.stat ? file.stat.mtime : 0;
    if (!this.texts) this.texts = new Map();
    const hit = this.texts.get(file.path);
    if (hit && hit.mtime === mtime) return hit.text;
    const text = typeof this.app.vault.cachedRead === 'function' ? await this.app.vault.cachedRead(file) : await this.app.vault.read(file);
    this.texts.set(file.path, { mtime, text });
    return text;
  }

  excluded() {
    const s = this.settings;
    return (p) => A.isExcluded(p, s.excludeFolders, s.includeReadmes, s.includeSystemFiles, this.schema || null);
  }

  /* The model for a range, with the AI's work. Writes attention.json. With a span (2.14.5, V.spanOf: the days another
     plugin opened the Map on), only the days in it count, and attention.json is left as the member's own range made it.
     2.16.0 (ICOR-83): the model is kept until something it reads moves (the live index's `gen`: any file, metadata or
     link; this device's opens; the range, the day, the settings it reads, the schema), and the Planner is asked for its
     projects once per compute (kept while its generation() stays the same), shared with Today, the areas and
     attention.json. */
  onunload() { this.unloaded = true; if (this.live) this.live.rec = null; }

  async compute(range, span, opts) {
    const warm = !!(opts && opts.warm);
    /* a draw while the warm-up builds the model waits for it, rather than building it a second time alongside */
    if (!warm && this.warmInflight) { try { await this.warmInflight; } catch (e) { /* the draw builds it */ } }
    const now = new Date();
    const s = this.settings;
    const minDay = span ? span.minDay : 0;
    const schema = this.schema || null;
    const planner = Suite.apiOf(this.app, 'planner', this.without);
    const projects = this.plannerProjects(planner);
    this.lastPlannerProjects = { planner: planner ? planner.raw : null, value: projects };
    const key = this.modelKey(range, minDay, now);
    let kept = this.modelKept;
    if (!(kept && this.live && kept.key === key && kept.schema === schema)) {
      const files = this.app.vault.getMarkdownFiles();
      const fm = (f) => A.frontmatterOf(this.app, f);
      const aiWork = await W.collectAiWork({
        files, typeOf: (f) => S.typeOfNote(fm(f)), frontmatter: fm, read: (f) => this.readText(f),
        resolve: A.resolverOf(this.app), now, windowDays: Math.max(range, 7), logType: S.T.log, conversationType: S.T.conversation,
      });
      const merged = Object.assign({}, s, { windowDays: range, minDay, opens: A.mergeOpens(s.opens, this.deviceOpens), schema });
      const model = A.buildModel(this.app, merged, now, { aiMarks: aiWork.marks });
      kept = this.modelKept = { key, schema, model, aiWork };
    }
    const { model, aiWork } = kept;
    /* the warm-up (2.16.2) builds the model and writes nothing: attention.json is written by the first draw, as before */
    if (!span && !warm) {
      /* attention.json again only when what it says may have moved: the model, the Planner's projects, the views */
      const writeKey = [kept, projects, JSON.stringify(this.views || [])];
      const last = this.attentionWrittenFor;
      if (!last || last[0] !== writeKey[0] || last[1] !== writeKey[1] || last[2] !== writeKey[2]) {
        this.attentionWrittenFor = writeKey;
        this.writeAttention(model, now, projects);
      }
    }
    /* 2.5.0: every area of life with its goals and projects, for the Map's and the List's "no attention" */
    try {
      const idx = this.vaultIndex();
      this.areas = G.gatherLife(idx, schema, G.gatherProjects(this.app, idx, planner, D.todayKey(now), projects).projects).filter((a) => a.path);
      /* 2.10.0 (ICOR-59): the goals, projects and habits nothing touched in the range, for the circular Map's outer rings */
      const have = new Set(model.nodes.map((n) => n.path));
      const dayOf = (p) => { const f = this.app.vault.getAbstractFileByPath(p); return f && f.stat ? N.activityDay(f.stat.mtime, now) : null; };
      this.drift = G.driftItems(this.areas, have, dayOf, range, minDay);
    } catch (e) { this.areas = []; this.drift = []; }
    return { model, aiWork };
  }

  /* What the kept model was built from (2.16.0): the live index's generation, this device's opens, the range, the day and
     the settings it reads. The same key, the same model. */
  modelKey(range, minDay, now) {
    const s = this.settings;
    return JSON.stringify([this.live ? this.live.gen : NaN, this.opensGen || 0, range, minDay, D.todayKey(now),
      s.excludeFolders, s.includeReadmes, s.includeSystemFiles, s.halfLifeDays, s.countFileEdits]);
  }

  /* Whether the kept model is the one Today would build now. */
  modelCurrent(range = 7) {
    const kept = this.modelKept;
    return !!(kept && this.live && kept.key === this.modelKey(range, 0, new Date()) && kept.schema === (this.schema || null));
  }

  /* The Planner's projects({ status: 'all' }) (2.16.0, ICOR-83): asked once per draw; kept while the Planner's
     generation() (ICOR Planner 1.25, "equal numbers, equal answers") stays the same, for the same Planner. A Planner
     without one is asked every time. Null without the Planner or when it fails. */
  plannerProjects(planner) {
    if (!planner || typeof planner.projects !== 'function') return null;
    const g = typeof planner.generation === 'function' ? Suite.call(planner, 'generation') : null;
    const kept = this.plannerKept;
    if (Number.isFinite(g) && kept && kept.api === planner.raw && kept.gen === g) return kept.value;
    const value = Suite.call(planner, 'projects', { status: 'all' });
    this.plannerKept = Number.isFinite(g) ? { api: planner.raw, gen: g, value } : null;
    return value;
  }

  /* What the Planner's answers stand at, for a cache's key: its generation(), else the changes it announced. */
  plannerStamp(planner) {
    const g = planner && typeof planner.generation === 'function' ? Suite.call(planner, 'generation') : null;
    /* the Planner's load too: a Planner turned off and on starts its generation again */
    return Number.isFinite(g) ? `g${g}@${this.idOf(planner.raw)}` : `t${this.plannerTick || 0}`;
  }

  /* A number per object (a schema, a plugin's api), for a cache's key: the same object, the same number. */
  idOf(obj) {
    if (!obj || typeof obj !== 'object') return 0;
    if (!this.ids) { this.ids = new WeakMap(); this.nextId = 1; }
    if (!this.ids.has(obj)) this.ids.set(obj, this.nextId++);
    return this.ids.get(obj);
  }

  /* A note's text is kept by its path and file time (readText): a file written, moved or deleted lets it go, so a new
     file at an old path is never read as the old one (2.16.0: the fuzz test found one with the same file time). */
  watchTexts() {
    const forget = (p) => { if (this.texts && typeof p === 'string') this.texts.delete(p); };
    const all = (f) => { if (f && f.children !== undefined && this.texts) this.texts.clear(); };
    this.registerEvent(this.app.vault.on('modify', (f) => forget(f && f.path)));
    this.registerEvent(this.app.vault.on('delete', (f) => { forget(f && f.path); all(f); }));
    this.registerEvent(this.app.vault.on('rename', (f, old) => { forget(old); forget(f && f.path); all(f); }));
  }

  /* The live index checked against the vault in idle slices (2.16.0): a missed or out-of-order event heals on its own.
     One check at a time; nothing when the index was never built (nothing has asked it yet). */
  reconcileSoon() {
    const live = this.live;
    if (!live || !live.built || this.reconciling) return false;
    if (!live.startReconcile()) return false;
    this.reconciling = true;
    const win = typeof window !== 'undefined' ? window : null;
    const idle = win && typeof win.requestIdleCallback === 'function' ? win.requestIdleCallback.bind(win) : null;
    const later = (fn) => (idle ? idle(fn, { timeout: 10000 }) : (win && win.setTimeout ? win.setTimeout : setTimeout)(() => fn(null), 200));
    const step = (deadline) => {
      if (this.unloaded) { this.reconciling = false; live.rec = null; return; }
      let done = true;
      try { done = live.reconcileStep(deadline && typeof deadline.timeRemaining === 'function' ? () => deadline.timeRemaining() : (() => { const t0 = Date.now(); return () => 8 - (Date.now() - t0); })()); } catch (e) { done = true; console.warn('ICOR Focus: the live index check failed', e); }
      if (done) this.reconciling = false; else later(step);
    };
    later(step);
    return true;
  }

  /* THE FIRST OPEN IN A SESSION IS WARM (2.16.2). The scale test (7 Dec 2026, 20,000 notes) found Focus Today's first
     open at 180–265 ms and the App navigation's Home and Map rows' first click at 151–192 ms, against 57–105 ms warm:
     the first draw built what is kept between draws (the vault index, the Planner's projects and today, the model, about
     70 ms of work at that size). Once the layout is ready, the schema read and every note's metadata in, those are
     built in idle time, one slice per idle period (WARM_ROOM_MS), in this order: the vault index, the Planner through
     its api (projects, today), then the model for Today's range (7 days), writing nothing. Each slice is skipped when
     what it builds is already current (a Focus tab restored with the layout may have drawn first), and waits while a
     Focus view is drawing. The vault moves a lot in the first minute (Obsidian's metadata, the Planner's sync, the
     Journal): a change in the WARM_SETTLE_MS after the layout is ready makes the model built again once things are
     quiet (WARM_QUIET_MS), at most WARM_AGAIN times. After that, a change is worked out on the next draw, as before:
     nothing runs in the background per save. Never before the layout is ready. `this.warmed` says how far it got. */
  warmSoon() {
    if (this.warmed || this.unloaded) return false;
    this.warmed = 'waiting';
    const win = typeof window !== 'undefined' ? window : null;
    const idle = win && typeof win.requestIdleCallback === 'function' ? win.requestIdleCallback.bind(win) : null;
    const timer = win && typeof win.setTimeout === 'function' ? win.setTimeout.bind(win) : setTimeout;
    const clear = win && typeof win.clearTimeout === 'function' ? win.clearTimeout.bind(win) : clearTimeout;
    const later = (fn) => (idle ? idle(fn, { timeout: WARM_WAIT_MS }) : timer(() => fn(null), 1000));
    const until = Date.now() + WARM_SETTLE_MS;
    let again = 0;
    let pending = false;
    const steps = [
      () => { this.vaultIndex(); },
      () => {
        const planner = Suite.apiOf(this.app, 'planner', this.without);
        this.plannerProjects(planner);
        return planner && typeof planner.today === 'function' ? Suite.callAsync(planner, 'today') : null;
      },
      () => {
        if (this.modelCurrent(7)) return null;
        const p = this.compute(7, null, { warm: true });
        this.warmInflight = p;
        const done = () => { if (this.warmInflight === p) this.warmInflight = null; };
        p.then(done, done);
        return p;
      },
    ];
    const stop = (why) => { this.warmed = why; };
    const run = (from) => {
      let i = from;
      pending = true;
      const step = (deadline) => {
        if (this.unloaded) { pending = false; return stop('unloaded'); }
        const room = deadline && typeof deadline.timeRemaining === 'function' ? deadline.timeRemaining() : WARM_ROOM_MS;
        if ((deadline && !deadline.didTimeout && room < WARM_ROOM_MS) || this.drawing()) { later(step); return undefined; }
        this.warmed = `step ${i + 1}`;
        let r;
        try { r = steps[i](); } catch (e) { pending = false; console.warn('ICOR Focus: the warm-up stopped', e); return stop('failed'); }
        i += 1;
        Promise.resolve(r).then(() => {
          if (this.unloaded) { pending = false; stop('unloaded'); } else if (i < steps.length) later(step); else { pending = false; stop('done'); }
        }, (e) => { pending = false; console.warn('ICOR Focus: the warm-up stopped', e); stop('failed'); });
        return undefined;
      };
      later(step);
    };
    /* the first minute: a change makes the model built again once the vault is quiet, a few times at most */
    let quiet = null;
    const check = () => {
      quiet = null;
      if (this.unloaded || again >= WARM_AGAIN || Date.now() > until + WARM_SETTLE_MS) return;
      if (pending) { quiet = timer(check, WARM_QUIET_MS); return; }
      if (!this.modelCurrent(7)) { again += 1; run(steps.length - 1); }
    };
    const off = this.live && typeof this.live.onChange === 'function' ? this.live.onChange(() => {
      if (Date.now() > until || again >= WARM_AGAIN || this.warmed === 'waiting' || this.unloaded) return;
      if (quiet) clear(quiet);
      quiet = timer(check, WARM_QUIET_MS);
    }) : null;
    if (typeof off === 'function') this.register(() => { off(); if (quiet) clear(quiet); });
    /* every note's metadata first: a model built before Obsidian has read them is out of date at once. Obsidian says
       'resolved' when its queue empties, but that may come before this asks: the count is looked at every second too */
    const mc = this.app.metadataCache;
    const busy = () => !!(mc && mc.inProgressTaskCount > 0);
    if (busy()) {
      let ref = null, poll = null, started = false;
      const go = () => {
        if (started || busy()) return;
        started = true;
        if (ref && typeof mc.offref === 'function') mc.offref(ref);
        if (poll) clear(poll);
        if (!this.unloaded && this.warmed === 'waiting') run(0);
      };
      if (typeof mc.on === 'function') { ref = mc.on('resolved', go); this.registerEvent(ref); }
      /* never forever: after WARM_WAIT_MS it starts anyway (the model is then built again if the vault moves) */
      const giveUp = Date.now() + WARM_WAIT_MS;
      const every = () => {
        poll = null;
        if (started || this.unloaded) return;
        if (Date.now() > giveUp) { started = true; if (ref && typeof mc.offref === 'function') mc.offref(ref); if (this.warmed === 'waiting') run(0); return; }
        go();
        if (!started) poll = timer(every, 1000);
      };
      poll = timer(every, 1000);
    } else run(0);
    return true;
  }

  /* Whether a Focus view is working out its draw now (the warm-up waits for it rather than doing the same work twice). */
  drawing() {
    const ws = this.app.workspace;
    const leaves = ws && typeof ws.getLeavesOfType === 'function' ? [...(ws.getLeavesOfType(VIEW_TYPE_FOCUS) || []), ...(ws.getLeavesOfType(VIEW_TYPE_INBOX) || [])] : [];
    return leaves.some((l) => l && l.view && l.view.inflight);
  }

  /* One pass over the vault (gather.vaultIndex), kept until a file is made, moved or deleted, a note's properties
     change, or the schema or the excluded folders do (2.16.0, ICOR-83). */
  vaultIndex() {
    const schema = this.schema || null;
    const s = this.settings;
    const key = JSON.stringify([this.live ? this.live.key('struct', 'meta') : NaN, s.excludeFolders, s.includeReadmes, s.includeSystemFiles]);
    const kept = this.indexKept;
    if (kept && this.live && kept.key === key && kept.schema === schema) return kept.idx;
    const idx = G.vaultIndex(this.app, schema, this.excluded());
    this.indexKept = { key, schema, idx };
    return idx;
  }

  /* A daily note's day, the kit's rule (the side's), else a note named YYYY-MM-DD in the daily notes folder. */
  dailyDateOf(path) {
    if (this.side && this.side.side && typeof this.side.side.dateOf === 'function') return this.side.side.dateOf(path);
    const f = this.app.vault.getAbstractFileByPath ? this.app.vault.getAbstractFileByPath(path) : null;
    if (!f || f.extension !== 'md' || !D.DAILY_NOTE_RE.test(f.basename)) return null;
    const folder = this.dailyFolder ? this.dailyFolder() : null;
    return folder && !f.path.startsWith(folder + '/') ? null : f.basename.slice(0, 10);
  }

  /* Everything a daily note's day depends on besides the note (the Daily notes and Templates settings are followed by
     the live index through their files in the settings folder). */
  dailyKey() {
    let folder = '';
    try { folder = (this.kit && this.dailyFolder()) || ''; } catch (e) { folder = ''; }
    return [folder, this.side && this.side.side ? 'kit' : 'name'].join('\n');
  }

  /* The Inbox folder, kept until a folder is made, moved or deleted or the schema changes (the live index asks on every
     event). */
  inboxFolderKept() {
    const schema = this.schema || null;
    const struct = this.live ? this.live.struct : NaN;
    const kept = this.inboxFolderMemo;
    if (kept && kept.struct === struct && kept.schema === schema) return kept.value;
    let value = null;
    try { value = this.inboxFolder(); } catch (e) { value = null; }
    this.inboxFolderMemo = { struct, schema, value };
    return value;
  }

  /* The areas of life (Key Elements) as the last compute found them. */
  lifeAreas() { return this.areas || []; }

  /* The drifting My Life items as the last compute found them (2.10.0). */
  driftItems() { return this.drift || []; }

  /* Whether ICOR Planner and ICOR Agents answer (their api, by plugin id and version): features hide without them. */
  hasPlanner() { const p = Suite.apiOf(this.app, 'planner', this.without); return !!(p && p.open); }
  hasChat() { const c = Suite.apiOf(this.app, 'chat', this.without); return !!(c && c.openWith); }

  /* The last line with words of a note, without its properties (the detail pane's "Last line"). */
  async lastLineOf(path) {
    const f = path && this.app.vault.getAbstractFileByPath ? this.app.vault.getAbstractFileByPath(path) : null;
    if (!f || f.extension !== 'md') return null;
    try { return B.lastLineOfText(await this.readText(f)); } catch (e) { return null; }
  }

  /* Pause a started project (the detail pane's P, 2.5.0): its status becomes "paused", with Undo in the notice.
     Only when the member asks; Focus writes nothing else. */
  pauseProject(path) { return this.setProjectStatus(path, S.PROJECT_STATUS.paused); }

  /* A project's status, picked in Context (3.0.2) or paused with P: written to the project note, with Undo in the
     notice. The project is the member's note, so Focus writes it the way Pause always did. */
  async setProjectStatus(path, status) {
    const f = path && this.app.vault.getAbstractFileByPath ? this.app.vault.getAbstractFileByPath(path) : null;
    if (!f || !this.app.fileManager || typeof this.app.fileManager.processFrontMatter !== 'function') return false;
    if (!Object.values(S.PROJECT_STATUS).includes(status)) return false;
    let before = null;
    await this.app.fileManager.processFrontMatter(f, (fm) => { before = fm.status == null ? null : fm.status; fm.status = status; });
    const frag = document.createDocumentFragment();
    const wrap = frag.createSpan ? frag.createSpan('ifocus-toast') : document.createElement('span');
    if (!frag.createSpan) frag.appendChild(wrap);
    const said = status === S.PROJECT_STATUS.paused ? `Paused ${this.displayNameOf(path)}. ` : `${this.displayNameOf(path)} is ${S.PROJECT_STATUS_LABEL[status]} now. `;
    wrap.createSpan({ text: said });
    const undo = wrap.createEl('a', { cls: 'ifocus-toast-undo', text: 'Undo' });
    const notice = new Notice(frag, 6000);
    undo.addEventListener('click', async () => {
      await this.app.fileManager.processFrontMatter(f, (fm) => { if (before == null) delete fm.status; else fm.status = before; });
      if (notice && notice.hide) notice.hide();
      this.refreshViews(true);
    });
    this.refreshViews(true);
    return true;
  }

  /* The project Status picker (3.0.2): Draft, Started, Paused, Finished, Dropped, the current one ticked, beside `at`
     (an element or { x, y }). */
  pickProjectStatus(path, current, at) {
    const menu = new Menu();
    for (const st of Object.values(S.PROJECT_STATUS)) {
      menu.addItem((mi) => mi.setTitle(S.PROJECT_STATUS_LABEL[st]).setIcon(PROJECT_STATUS_ICON[st] || 'circle').setChecked(st === current)
        .onClick(() => { if (st !== current) void this.setProjectStatus(path, st); }));
    }
    const pos = anchorOf(at);
    menu.showAtPosition(pos);
    return true;
  }

  /* A task as ICOR Planner has it (its api.task, 2.0.3 on): its days, its project and `editable` ({ status, due, plan,
     link }: what may change), or null with no Planner (or an older one), so the rows show their value and offer
     nothing (3.0.2). */
  plannerTask(path) {
    const planner = Suite.apiOf(this.app, 'planner', this.without);
    if (!planner || !planner.task || !planner.editTask || !path) return null;
    const t = Suite.call(planner, 'task', path);
    return t && t.editable && typeof t.editable === 'object' ? t : null;
  }

  /* The Planner's own picker for one field of a task, beside `at` (3.0.2). False, with a calm notice, without it. */
  editTask(path, field, at) {
    const planner = Suite.apiOf(this.app, 'planner', this.without);
    if (!planner || !planner.editTask) { new Notice('Turn on ICOR Planner to change this task.'); return false; }
    return Suite.call(planner, 'editTask', path, field, at && typeof at.getBoundingClientRect === 'function' ? at : anchorOf(at)) === true;
  }

  async gatherToday(model, aiWork) {
    const suite = Suite.suiteOf(this.app, this.without);
    /* the Planner's projects as the compute just before asked them (2.16.0): the same Planner, else asked again */
    const asked = this.lastPlannerProjects && suite.planner && this.lastPlannerProjects.planner === suite.planner.raw ? this.lastPlannerProjects.value : undefined;
    return G.gatherToday({
      app: this.app, schema: this.schema || null, suite, now: new Date(),
      model, aiWork, readText: (f) => this.readText(f), excluded: this.excluded(), dailyFolder: this.dailyFolder(),
      inboxPage: (now) => this.inboxPage(now),
      core: Core.missingCore(this.app, this.without),
      vaultIndex: () => this.vaultIndex(), plannerProjects: asked, leadName: () => this.leadName(),
    });
  }

  /* The lead bot's name ("Holista"), or null. 2.16.0: from the live index's bots, by path. */
  leadName() {
    if (!this.live) return G.leadBotName(this.app, this.schema || null);
    const bots = this.live.filesOf(this.schema || null, S.T.bot).sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
    return G.leadBotName(this.app, this.schema || null, bots);
  }

  /* A core plugin the member asked to turn on (they clicked "Turn it on" on Today), or Community plugins. */
  async turnOnCore(line) {
    if (!line) return false;
    if (line.action === 'settings') return Core.openCommunityPlugins(this.app);
    if (line.action !== 'enable' && line.action !== 'reload') return false;
    const on = line.action === 'reload' ? await Core.reloadCore(this.app, line.id) : await Core.enableCore(this.app, line.id);
    if (on) new Notice(`${line.name} is on.`);
    else { new Notice(`${line.name} could not be turned on here. Turn it on in Settings, Community plugins.`); Core.openCommunityPlugins(this.app); }
    (window.setTimeout ? window.setTimeout.bind(window) : setTimeout)(() => this.refreshViews(true), 400);
    return on;
  }

  /* THE DAY ROLLS OVER AT LOCAL MIDNIGHT (2.2.6, R3-43), the way ICOR Planner 1.6.4 does it: a check every
     minute (registerInterval; a sleeping computer misses a timer set for midnight), when the window gets the focus
     back or wakes, and when ICOR Planner says the day changed (`icor-planner:changed` with kinds ["day"]). Focus
     needs none of them but the minute check: with the Planner off, the event simply never comes. */
  watchDay() {
    const check = () => { this.checkDay(); };
    this.registerInterval(window.setInterval(check, 60000));
    this.registerDomEvent(window, 'focus', check);
    this.registerDomEvent(document, 'visibilitychange', () => { if (!document.hidden) check(); });
    this.registerEvent(this.app.workspace.on('icor-planner:changed', (detail) => {
      if (detail && Array.isArray(detail.kinds) && detail.kinds.includes('day')) check();
    }));
  }

  /* When the local day is not the one Focus last drew: every Focus view (Today, Map, List) reads the vault again
     and draws again, the date line, today, this week, the headline and what needs you. The day comes from the
     clock everything else reads (Date). True when it moved on. `now` is for a test's clock. */
  checkDay(now) {
    const today = D.todayKey(now);
    if (!this.dayShown) { this.dayShown = today; return false; }
    if (today === this.dayShown) return false;
    this.dayShown = today;
    /* 2.16.0 (review): the Inbox number reads the days before today, so a new day moves it (the navigation's count too) */
    this.inboxMoved();
    this.refreshViews(true);
    if (this.side) this.side.refresh();
    return true;
  }

  refreshViews(force) {
    const ws = this.app.workspace;
    for (const leaf of [...ws.getLeavesOfType(VIEW_TYPE_FOCUS), ...(ws.getLeavesOfType(VIEW_TYPE_INBOX) || [])]) {
      if (!(leaf.view instanceof FocusView)) continue;
      if (force || leaf.view.isVisible()) leaf.view.refresh();
      else leaf.view.dirty = true;
    }
  }

  /* Write the ranked model to the machine layer (GL-1008): the adapter only,
   * `exists` then `mkdir`, only this plugin's own subfolder, regenerated and
   * never a source; a failed write is logged and swallowed. */
  async writeAttention(model, now, asked) {
    const adapter = this.app.vault && this.app.vault.adapter;
    if (!adapter) return;
    try {
      for (const dir of [A.META_DIR, A.ATTENTION_DIR]) {
        const p = normalizePath(dir);
        if (!(await adapter.exists(p))) await adapter.mkdir(p);
      }
      /* 2.16.0: the Planner's projects as compute asked them; asked here only when called on its own */
      const projects = asked !== undefined ? asked : Suite.call(Suite.apiOf(this.app, 'planner', this.without), 'projects', { status: 'all' });
      const projectStats = new Map(Array.isArray(projects) ? projects.map((p) => [p.path, p]) : []);
      const payload = A.attentionPayload(model, Object.assign({}, this.settings, { schema: this.schema || null }), now, { views: this.views || [], projectStats });
      this.lastPayload = payload;
      const sameAs = JSON.stringify(Object.assign({}, payload, { generated_at: null }));
      if (sameAs === this.lastAttention) return;
      await adapter.write(normalizePath(A.ATTENTION_PATH), JSON.stringify(payload, null, 2));
      this.lastAttention = sameAs;
    } catch (err) {
      console.warn(`ICOR Focus: could not write ${A.ATTENTION_PATH}`, err);
    }
  }

  topLevelFolders() {
    return this.app.vault.getRoot().children.filter((f) => f.children !== undefined).map((f) => f.name);
  }

  async adoptDefaults() {
    const names = new Set(this.topLevelFolders());
    const next = S.adoptExcludeFolders(this.settings.excludeFolders, (n) => names.has(n));
    if (next === this.settings.excludeFolders) return;
    this.settings.excludeFolders = next;
    await this.saveSettings();
    this.refreshViews();
  }

  pruneOpens() { A.pruneOpensLog(this.deviceOpens); }

  /* ---- the other plugins ---- */

  hasCommand(id) { return Suite.hasCommand(this.app, id); }

  runCommand(id) { return Suite.runCommand(this.app, id); }

  /* A project in the Planner's Projects view, on that project, when the Planner is there (its api.open: the
     contract's { view: 'projects', path }, with `project` beside it for a Planner before 1.5.1); else its note. */
  openProject(path) {
    const planner = Suite.apiOf(this.app, 'planner', this.without);
    if (planner && planner.open) return Suite.callAsync(planner, 'open', { view: 'projects', path, project: path });
    return UI.openPath(this.app, path);
  }

  async openWithAi(prompt, notes) {
    const chat = Suite.apiOf(this.app, 'chat', this.without);
    if (!chat || !chat.openWith) { new Notice('Turn on ICOR Agents to work on this with your AI.'); return false; }
    return Suite.callAsync(chat, 'openWith', { prompt, notes: notes || [] });
  }

  async newJournalEntry(prompt) {
    const journal = Suite.apiOf(this.app, 'journal', this.without);
    if (journal && journal.newEntry) return Suite.callAsync(journal, 'newEntry', { prompt });
    new Notice('Turn on ICOR Journal to write an entry from here.');
    return null;
  }

  /* The lesson on app.myicor.com when Connect gave its link, else ICOR Connect's myICOR dashboard. */
  openJourney(url) {
    if (typeof url === 'string' && /^https:\/\//.test(url)) { window.open(url); return true; }
    const connect = Suite.apiOf(this.app, 'connect', this.without);
    return connect && connect.open ? Suite.callAsync(connect, 'open', 'home') : null;
  }


  /* ---- the Inbox view (2.8.0, ICOR-67) ---- */

  /* The Inbox folder: a top-level "… Inbox" folder (ICOR Interface's rule), else the schema's Input folder. */
  inboxFolder() {
    const root = this.app.vault.getRoot ? this.app.vault.getRoot() : null;
    const tops = ((root && root.children) || []).filter((c) => c.children !== undefined).map((c) => c.name);
    const exists = (p) => !!(this.app.vault.getAbstractFileByPath && this.app.vault.getAbstractFileByPath(p));
    return Intake.inboxFolderOf(tops, S.inboxFoldersOf(this.schema || null, this.dailyFolder ? this.dailyFolder() : null, tops), exists);
  }

  /* Every file and folder under the Inbox folder: { inbox, files: [{ path, ext, ctime, mtime, frontmatter }], folders }. */
  inboxEntries() {
    const inbox = this.inboxFolder();
    if (!inbox) return { inbox: null, files: [], folders: [] };
    const files = [];
    const folders = [];
    const top = this.app.vault.getAbstractFileByPath ? this.app.vault.getAbstractFileByPath(inbox) : null;
    const walk = (f) => {
      for (const c of (f && f.children) || []) {
        if (c.children !== undefined) { if (!c.name.startsWith('.')) { folders.push(c.path); walk(c); } continue; }
        files.push({ path: c.path, ext: c.extension, ctime: c.stat ? c.stat.ctime : 0, mtime: c.stat ? c.stat.mtime : 0,
          frontmatter: c.extension === 'md' ? A.frontmatterOf(this.app, c) : null });
      }
    };
    if (top && top.children) walk(top);
    else {
      const all = typeof this.app.vault.getFiles === 'function' ? this.app.vault.getFiles() : this.app.vault.getMarkdownFiles();
      for (const c of all) if (c.path.startsWith(inbox + '/')) files.push({ path: c.path, ext: c.extension, ctime: c.stat ? c.stat.ctime : 0, mtime: c.stat ? c.stat.mtime : 0, frontmatter: c.extension === 'md' ? A.frontmatterOf(this.app, c) : null });
    }
    return { inbox, files, folders };
  }

  /* THE INBOX NUMBER (2.14.2, validation weeks 2 and 3, M1): one definition for Today's Inbox row, the Inbox view and
     the App navigation's Inbox row. Everything the Inbox view lists, from inboxPage(): the files waiting in the Inbox
     folder (minus Nothing to do), the lines of the daily notes before today not carried on (process.js's rule, minus
     Nothing to do), and the sources not read. → { files, lines, sources, total } (Intake.countsOf). */
  async inboxCounts(now = new Date()) {
    return Intake.countsOf(await this.inboxPage(now));
  }

  /* The count navItem hands the App navigation on every draw: the total inboxChanged() last worked out (it runs on
     every change to the vault and to the marks). Null until the first one is worked out (the row then says nothing
     for a moment, never a different number); asking starts it. */
  navInboxCount() {
    if (typeof this.lastInboxCount !== 'number') { this.inboxChanged().catch(() => {}); return null; }
    return this.lastInboxCount;
  }

  /* Something the Inbox number reads changed (a file, a mark): the kept page is let go and the number worked out
     again. Today and the Inbox view, drawn right after, take the same page (one gathering per change). */
  inboxMoved() {
    this.invalidateInbox();
    this.inboxChanged().catch(() => {});
  }

  invalidateInbox() { this.inboxGen = (this.inboxGen || 0) + 1; }

  /* Work the Inbox number out again; when it moved, tell the App navigation (the kit's nav contract). */
  async inboxChanged(now = new Date()) {
    /* the last one asked wins: an earlier one that finishes later is let go */
    const seq = this.inboxSeq = (this.inboxSeq || 0) + 1;
    let n = null;
    try { n = (await this.inboxCounts(now)).total; } catch (e) {
      /* never left blank (every draw would ask again): the files waiting, which need no reading */
      if (typeof this.lastInboxCount === 'number') return;
      try { const en = this.inboxEntries(); n = Intake.waitingCount({ inbox: en.inbox, files: en.files, skipped: this.settings.inboxSkipped || {} }); } catch (e2) { n = 0; }
    }
    if (seq !== this.inboxSeq && typeof this.lastInboxCount === 'number') return;
    if (n === this.lastInboxCount) return;
    this.lastInboxCount = n;
    try { if (typeof IcorKit.navChanged === 'function') IcorKit.navChanged(this.app, (this.manifest && this.manifest.id) || 'icor-for-life-focus'); } catch (e) { /* the navigation redraws on its own */ }
  }

  /* Whether the note a daily note's link points to was made from that daily note (2.14.2): its `from` or
     `linked_note` is the daily note, the daily note's `processed_into` lists it, or ICOR Objects' own record of what it
     made says so. → (dailyFile) => (target) => boolean. */
  madeFromOf(daily) {
    const app = this.app;
    const mc = app.metadataCache;
    const dest = (t, from) => (mc && typeof mc.getFirstLinkpathDest === 'function' ? mc.getFirstLinkpathDest(String(t).split('#')[0].trim(), from) : null);
    const targetsOf = (v) => (Array.isArray(v) ? v : [v]).filter((x) => typeof x === 'string')
      .map((x) => { const m = /\[\[([^\]|#]+)/.exec(x); return (m ? m[1] : x).trim(); }).filter(Boolean);
    const dailyFm = A.frontmatterOf(app, daily) || {};
    const processed = new Set(targetsOf(dailyFm.processed_into).map((t) => { const f = dest(t, daily.path); return f ? f.path : null; }).filter(Boolean));
    const objects = app.plugins && app.plugins.plugins ? app.plugins.plugins['icor-for-life-objects'] : null;
    const inline = objects && objects.inline && typeof objects.inline.madeFrom === 'function' ? objects.inline : null;
    return (target) => {
      const f = dest(target, daily.path);
      if (!f || f.path === daily.path) return false;
      if (processed.has(f.path)) return true;
      const fm = A.frontmatterOf(app, f) || {};
      for (const key of ['from', 'linked_note']) {
        for (const t of targetsOf(fm[key])) { const g = dest(t, f.path); if (g && g.path === daily.path) return true; }
      }
      if (inline) { try { if (inline.madeFrom(f, daily.path)) return true; } catch (e) { /* Objects changed: not known */ } }
      return false;
    };
  }

  /* The sources not read yet, newest first (gather.js; 2.14.2: never a template or another system file). */
  unreadSources(now = new Date()) {
    const schema = this.schema || null;
    if (!this.live) return G.unreadSources(this.app, schema, now);
    /* 2.16.0 (ICOR-83): the notes of type source from the live index, kept until a file is made, moved or deleted or a
       note's properties change (`consumed` is one), a source without a birth time is written (its time), and for the
       day (their age) */
    const key = `${this.live.key('struct', 'meta', 'inbox')}|${D.todayKey(now)}`;
    const kept = this.unreadKept;
    if (kept && kept.key === key && kept.schema === schema) return kept.value;
    const value = G.unreadSources(this.app, schema, now, this.live.filesOf(schema, S.T.source));
    this.unreadKept = { key, schema, value };
    return value;
  }

  /* The daily notes by their day: the side's rule (the kit's daily notes), else a note named YYYY-MM-DD. */
  dailyFilesByDay() {
    if (this.live) { try { return this.live.dailyByDay(this.dailyFolder ? this.dailyFolder() : null); } catch (e) { /* below */ } }
    if (this.side && this.side.side && typeof this.side.dailyByDay === 'function') { try { return this.side.dailyByDay(); } catch (e) { /* below */ } }
    const folder = this.dailyFolder ? this.dailyFolder() : null;
    const out = new Map();
    for (const f of this.app.vault.getMarkdownFiles()) {
      if (folder && !f.path.startsWith(folder + '/')) continue;
      if (D.DAILY_NOTE_RE.test(f.basename)) pickDaily(out, f.basename.slice(0, 10), f);
    }
    return out;
  }

  /* What the Inbox view draws: the file groups, the daily notes' open lines, the sources to read. The one gatherer of
     the Inbox: Today, the view and the navigation count from it (inboxCounts). */
  inboxPage(now = new Date()) {
    const day = D.todayKey(now);
    /* 2.16.0 (ICOR-83): kept until something the page reads moves (the live index: a file made, moved or deleted, a
       note's properties, a daily note before today, a file in the Inbox), a mark is set (invalidateInbox), or the day */
    const gen = `${this.inboxGen || 0}|${this.live ? this.live.key('struct', 'meta', 'pastDaily', 'inbox') : NaN}|${this.schema ? 's' : 'n'}`;
    const c = this.inboxCache;
    if (c && c.gen === gen && c.day === day && c.schema === (this.schema || null)) return c.page;
    const page = this.gatherInbox(now);
    this.inboxCache = { gen, day, page, schema: this.schema || null };
    page.catch(() => { if (this.inboxCache && this.inboxCache.page === page) this.inboxCache = null; });
    return page;
  }

  async gatherInbox(now) {
    const e = this.inboxEntries();
    const today = D.todayKey(now);
    this.settings.inboxSkipped = Intake.pruneSetAside(this.settings.inboxSkipped, (p) => !!this.app.vault.getAbstractFileByPath(p), today);
    const g = Intake.inboxGroups({ inbox: e.inbox, files: e.files, folders: e.folders, skipped: this.settings.inboxSkipped, now,
      isHandwriting: (fm) => !!fm && S.isKindOf(this.schema || null, S.typeOfNote(fm), 'handwriting') });
    /* the daily side's To process, for the note of today: yesterday's lines, then the 14 days before */
    const byDay = this.dailyFilesByDay();
    const texts = new Map();
    const yesterday = P.dayBefore(today);
    for (let n = 0; n <= (this.historyDays || P.EARLIER_DAYS); n++) {
      const d = D.addDaysKey(yesterday, -n);
      const f = byDay.get(d);
      if (f) { try { texts.set(d, await this.readText(f)); } catch (err) { /* unreadable */ } }
    }
    const plan = P.processPlan({ flaggedOnly: !!this.settings.flaggedOnly && !this.showLegacyTags, date: today, today, earlierDays: this.historyDays || P.EARLIER_DAYS, notes: (d) => (texts.has(d) ? texts.get(d) : null), skipped: this.settings.processSkipped || {},
      tags: this.showLegacyTags ? new Set([...P.carryTagsOf(this.schema || null)].filter((t) => !['task', 'note', 'source'].includes(t))) : P.carryTagsOf(this.schema || null), madeFrom: (d) => (byDay.get(d) ? this.madeFromOf(byDay.get(d)) : null) });
    const sources = this.unreadSources(now);
    /* 2.16.0 (review): every daily note of some days, two of one day included (Today's row hands them all to the AI) */
    const folder = this.dailyFolder ? this.dailyFolder() : null;
    const dailyInRange = this.live ? (from, to) => this.live.dailyBetween(from, to, folder) : null;
    return { inbox: e.inbox, groups: g.groups, waitingCount: g.waitingCount, setAsideCount: g.setAsideCount, lines: plan.lines.concat(plan.earlier), context: plan.context || [], dailyFiles: byDay, dailyInRange, sources };
  }

  /* 2.14.1's name for inboxPage. */
  gatherInboxPage(now) { return this.inboxPage(now); }

  /* Open the Inbox view: the one already open, else a new tab (or the tab asked for). */
  async openInbox(newTab) {
    const ws = this.app.workspace;
    let leaf = !newTab ? ws.getLeavesOfType(VIEW_TYPE_INBOX)[0] : null;
    const made = !leaf;
    if (made) {
      leaf = ws.getLeaf('tab');
      await leaf.setViewState({ type: VIEW_TYPE_INBOX, active: true });
    } else if (typeof leaf.loadIfDeferred === 'function') await leaf.loadIfDeferred();
    await ws.revealLeaf(leaf);
    ws.setActiveLeaf(leaf, { focus: true });
    if (leaf.view instanceof FocusInboxView) {
      /* a new view draws itself as it opens; an open one only when something changed while it was hidden */
      if (!made && leaf.view.dirty) leaf.view.refresh();
      leaf.view.contentEl.focus();
    }
    return leaf;
  }

  /* A daily note at a line, the cursor at its end (the side's Open at line). */
  async openAtLine(path, line, ev) {
    if (this.side && typeof this.side.openAt === 'function') return this.side.openAt(path, line, ev);
    const f = path ? this.app.vault.getAbstractFileByPath(path) : null;
    if (!f) return null;
    const leaf = this.app.workspace.getLeaf(false);
    return leaf.openFile(f, { active: true, eState: { line } });
  }

  /* A note open in front, then a command that acts on the note in front (Ink's process, Objects' change type, Move). */
  async runOn(path, commandId) {
    const f = path ? this.app.vault.getAbstractFileByPath(path) : null;
    if (!f) return false;
    const leaf = this.app.workspace.getLeaf(false);
    await leaf.openFile(f, { active: true });
    this.app.workspace.setActiveLeaf(leaf, { focus: true });
    return this.runCommand(commandId);
  }

  async setAsideFile(path) {
    this.settings.inboxSkipped = Intake.setAside(this.settings.inboxSkipped, path, D.todayKey());
    await this.saveSettings();
    this.inboxMoved();
    this.refreshViews(true);
  }

  /* Delete from the Inbox (3.0.3, Tom 9 Dec: "the option to directly delete notes there too, so accidentally created
     notes/canvases can get deleted"): the file goes to the vault's own trash folder, `.trash` (Obsidian's own, hidden,
     never synced), so Undo can put it back. Returns where it went, or null when it could not be moved. */
  async trashInboxFile(path) {
    const f = this.app.vault.getAbstractFileByPath(path);
    const adapter = this.app.vault.adapter;
    if (!f || !adapter || typeof adapter.rename !== 'function') return null;
    if (!(await adapter.exists('.trash'))) await adapter.mkdir('.trash');
    const slash = path.lastIndexOf('/');
    const name = path.slice(slash + 1);
    const dot = name.lastIndexOf('.');
    const stem = dot > 0 ? name.slice(0, dot) : name;
    const ext = dot > 0 ? name.slice(dot) : '';
    let to = `.trash/${name}`;
    for (let n = 2; await adapter.exists(to); n++) to = `.trash/${stem} ${n}${ext}`;
    await adapter.rename(path, to);
    this.inboxMoved();
    this.refreshViews(true);
    return to;
  }

  /* Undo of a delete: back to where it was, unless something new took that place. */
  async restoreInboxFile(from, path) {
    const adapter = this.app.vault.adapter;
    if (!(await adapter.exists(from)) || (await adapter.exists(path))) return false;
    await adapter.rename(from, path);
    this.inboxMoved();
    this.refreshViews(true);
    return true;
  }

  async bringBackFile(path) {
    this.settings.inboxSkipped = Intake.bringBack(this.settings.inboxSkipped, path);
    await this.saveSettings();
    this.inboxMoved();
    this.refreshViews(true);
  }

  // The pending link belongs to this vault on this device. Store the destination
  // and a digest of the original line, never a second copy of the capture.
  async pendingKey(key) {
    if (!this.app.saveLocalStorage || !this.app.loadLocalStorage || !globalThis.crypto?.subtle) return null;
    const digest = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(key));
    return 'icor-focus-pending-' + Array.from(new Uint8Array(digest), (n) => n.toString(16).padStart(2, '0')).join('');
  }

  rememberLink(key, record) {
    if (!key) return;
    try { this.app.saveLocalStorage(key, record); }
    catch (e) { if (record) new Notice('Keep this tab open until the link is saved. Retry information could not be stored.'); }
  }

  async carryLine(path, line, text, tag) {
    const { vault } = this.app;
    const file = path && vault.getAbstractFileByPath(path);
    if (!file || !['task', 'note', 'source'].includes(tag)) return;
    if (!this.carries) this.carries = new Map();
    const key = JSON.stringify([path, line, text]);
    const state = this.carries.get(key) || {};
    if (state.busy) return;
    state.busy = true;
    this.carries.set(key, state);
    let linked = false;
    let pending = null;
    try {
      pending = await this.pendingKey(key);
      const record = pending ? this.app.loadLocalStorage(pending) : null;
      if (!state.path && record?.path && typeof record.path === 'string') {
        state.path = record.path;
        state.tag = record.tag;
      }
      if (state.path && state.tag !== tag) {
        new Notice('This line already has a saved ' + state.tag + '. Finish linking it first.');
        return;
      }
      const match = (raw) => raw != null && raw.trim() === text;
      const raw = (await vault.read(file)).split('\n')[line];
      if (!match(raw)) { new Notice('This line moved or changed. Open the original before continuing.'); return; }
      if (!state.path) {
        const task = tag === 'task';
        const api = Suite.apiOf(this.app, task ? 'planner' : 'objects', this.without);
        if (!api || !(task ? api.addTask : api.createObject)) {
          new Notice(task ? 'Enable ICOR Planner to create a task.' : 'Enable ICOR Objects to file this line.');
          return;
        }
        const title = P.wordsOf(raw).replace(/\s+#(?:task|note|source)$/i, '');
        if (task) {
          const result = await api.addTask({ title, linkedNote: path });
          state.path = result && result.path;
        } else {
          state.path = await api.createObject(tag, { title: title.slice(0, 100), body: raw.trimEnd(), links: { from: [path] } });
        }
        if (!state.path) throw new Error('No destination');
        state.tag = tag;
        this.rememberLink(pending, { path: state.path, tag });
      }
      const target = vault.getAbstractFileByPath(state.path);
      if (!target || target === file) throw new Error('Destination unavailable');
      const name = this.app.metadataCache.fileToLinktext(target, path, true);
      if (!name || /[\[\]\n\r|#^]/.test(name)) throw new Error('Unsafe link');
      await vault.process(file, (data) => {
        const lines = data.split('\n');
        if (lines[line] !== raw || vault.getAbstractFileByPath(state.path) !== target) return data;
        lines[line] = raw.replace(/\r?$/, (end) => ' ↗ [[' + name + ']]' + end);
        linked = true;
        return lines.join('\n');
      });
    } catch (e) {
      linked = false;
      if (!state.path) new Notice('Could not confirm a save. Check the destination before trying again.');
    } finally {
      state.busy = false;
      if (linked) this.rememberLink(pending, null);
      if (linked || !state.path) this.carries.delete(key);
      if (state.path) {
        const fragment = createFragment();
        fragment.append(linked ? 'Linked. ' : 'Saved without a link. Check the original line. ');
        const button = fragment.createEl('button', { text: 'Open ' + state.path.split('/').pop().replace(/\.md$/, '') });
        const message = new Notice(fragment, linked ? 8000 : 0);
        button.addEventListener('click', () => {
          if (vault.getAbstractFileByPath(state.path)) this.app.workspace.openLinkText(state.path, path, true);
          else new Notice('The saved destination has moved or been deleted.');
        });
        if (!linked) {
          const retry = button.parentElement?.createEl('button', { text: 'Retry link' });
          retry?.addEventListener('click', () => { message.hide(); this.carryLine(path, line, text, state.tag); });
          const dismiss = button.parentElement?.createEl('button', { text: 'Forget pending link' });
          dismiss?.addEventListener('click', () => {
            this.rememberLink(pending, null);
            this.carries.delete(key);
            message.hide();
            new Notice('The destination still exists. Check it before creating another.');
          });
        }
      }
      this.inboxMoved();
      this.refreshViews(true);
      if (this.side) this.side.refresh();
    }
  }

  /* Whether ICOR Planner can add a task for Focus (its api.addTask, 1.1.0 on). */
  canAddTask() { const p = Suite.apiOf(this.app, 'planner', this.without); return !!(p && p.addTask); }

  /* A project's next task, typed in Context (2.9.0, P1.2): the Planner's api.addTask, linked to the project; Focus draws
     again once the Planner knows it, so the project leaves "Projects without a next task". Resolves to { path } or null. */
  async addNextTask(projectPath, title) {
    const planner = Suite.apiOf(this.app, 'planner', this.without);
    const words = String(title || '').replace(/\s+/g, ' ').trim();
    if (!planner || !planner.addTask || !words || !projectPath) return null;
    const res = await Suite.callAsync(planner, 'addTask', { title: words, linkedNote: projectPath });
    if (!res) { new Notice('The task could not be added. Is ICOR Planner on?'); return null; }
    this.refreshViews(true);
    (window.setTimeout ? window.setTimeout.bind(window) : setTimeout)(() => this.refreshViews(true), 1200);
    return res;
  }

  /* A daily line's Nothing to do: the daily side's own mark, so the side and the Inbox view agree. */
  async setAsideLine(day, text) {
    this.settings.processSkipped = P.pruneSkipped(P.skip(this.settings.processSkipped, day, text), D.todayKey());
    await this.saveSettings();
    this.inboxMoved();
    this.refreshViews(true);
    if (this.side) this.side.refresh();
  }

  async bringBackLine(day, text) {
    this.settings.processSkipped = P.unskip(this.settings.processSkipped, day, text);
    await this.saveSettings();
    this.inboxMoved();
    this.refreshViews(true);
    if (this.side) this.side.refresh();
  }

  /* The reading queue (the side's rule: the sources' Base on "Reading queue", else the Base, else the List). */
  openReadingQueue() {
    if (this.side && typeof this.side.openReadingQueue === 'function') return this.side.openReadingQueue();
    return this.openFocus('list');
  }

  /* A notice with Undo, the way Pause does it. */
  undoNotice(text, undo) {
    const frag = document.createDocumentFragment();
    const wrap = frag.createSpan ? frag.createSpan('ifocus-toast') : document.createElement('span');
    if (!frag.createSpan) frag.appendChild(wrap);
    wrap.createSpan({ text: `${text} ` });
    const a = wrap.createEl('a', { cls: 'ifocus-toast-undo', text: 'Undo' });
    const notice = new Notice(frag, 6000);
    a.addEventListener('click', async () => { await undo(); if (notice && notice.hide) notice.hide(); });
    return notice;
  }

  /* ---- opening ---- */

  withView(fn) {
    const leaf = this.app.workspace.getLeavesOfType(VIEW_TYPE_FOCUS)[0];
    if (leaf && leaf.view instanceof FocusView) return fn(leaf.view);
    return this.openFocus('list').then(() => {
      const l = this.app.workspace.getLeavesOfType(VIEW_TYPE_FOCUS)[0];
      if (l && l.view instanceof FocusView) fn(l.view);
    });
  }

  /* Open Focus on a view (today, map or list; the last one when left out),
   * with a saved view (its id, name or 1 to 9) applied, or on a span of days: { from, to } as ISO dates (2.14.5,
   * ICOR Planner's "Where the week went"). The span is not saved: the member's range stays as it was, and any other
   * open of Focus, or the range control, goes back to it. */
  async openFocus(view, savedView) {
    const tab = TABS.some((t) => t.id === view) ? view : (this.settings.view || 'today');
    this.span = V.spanArg(savedView);
    if (savedView != null && !this.span) {
      const v = this.views.find((x) => x.id === savedView || x.name === savedView) || V.viewForKey(this.views, savedView);
      if (v) { this.settings.filters = V.normaliseFilters(v.filters); this.settings.windowDays = this.settings.filters.range; }
    }
    this.settings.view = tab;
    /* 2.13.1 (flow qualification F05-Home): the view first, the settings written after it, not before */
    const saved = this.saveSettings();
    const existing = this.app.workspace.getLeavesOfType(VIEW_TYPE_FOCUS);
    let leaf = existing[0];
    let made = false;
    if (!leaf) {
      leaf = this.app.workspace.getLeaf('tab');
      await leaf.setViewState({ type: VIEW_TYPE_FOCUS, active: true, state: { tab } });
      made = true;
    }
    this.app.workspace.revealLeaf(leaf);
    this.app.workspace.setActiveLeaf(leaf, { focus: true });
    if (leaf.view instanceof FocusView) {
      /* 2.16.0: a view made just now is already drawing this tab (its onOpen): wait for that draw, never a second one */
      const drawing = made && leaf.view.tab === tab && leaf.view.inflight;
      leaf.view.setTab(tab, true);
      if (drawing) await drawing; else await leaf.view.refresh();
      leaf.view.contentEl.focus();
    }
    await saved;
  }

  async loadSettings() {
    const saved = (await this.loadData()) || {};
    // Existing installations keep their queue until the owner opts in.
    this.settings = Object.assign({}, DEFAULT_SETTINGS, { flaggedOnly: !Object.keys(saved).length }, saved);
    if (!this.settings.opens) this.settings.opens = {};
    /* 1.x kept the range and "My Life + contacts" on their own */
    if (!saved.filters) {
      this.settings.filters = V.normaliseFilters({ range: this.settings.windowDays, myLife: this.settings.entitiesOnly === true });
    } else {
      this.settings.filters = V.normaliseFilters(saved.filters);
    }
    this.settings.windowDays = this.settings.filters.range;
    this.settings.views = Array.isArray(this.settings.views) ? V.normaliseViews({ views: this.settings.views }).views : null;
  }

  async saveSettings() { await this.saveData(this.settings); }

  saveDeviceOpens() { this.app.saveLocalStorage(OPENS_STORAGE_KEY, this.deviceOpens); }
}

/* The gates' surface: every pure function, by its name. */
const __test = Object.assign({},
  S, D, W, A, V, G, N, I, L,
  { MapPanel: M.MapPanel, nodeSubject: M.nodeSubject, areaSubject: M.areaSubject, areaCounts: M.areaCounts, segmentTone: M.segmentTone,
    driftSubject: M.driftSubject, radialModel: M.radialModel, circleStatus: M.circleStatus, dayBoxes: M.dayBoxes, signalSections: M.signalSections, isFutureDaily: M.isFutureDaily,
    SHAPE_KEY: M.SHAPE_KEY, SHAPES: M.SHAPES },
  { radial: RL, RadialMap: Radial.RadialMap },
  B,
  { glyphOfStatus: Glyphs.glyphOfStatus, GLYPHS: Glyphs.GLYPHS, footHints, primaryAction },
  { FocusContext: Context.FocusContext, partSpecs: Context.partSpecs, selectionDecision: Context.selectionDecision, kitStateOf: Context.kitStateOf,
    doActions: Context.doActions, propAction: Context.propAction, footKeys: Context.footKeys, drawSubject: Context.drawSubject,
    PART_FOCUS: Context.PART_FOCUS, PART_INBOX: Context.PART_INBOX, FocusInboxViewClass: FocusInboxView },
  Words,
  { CORE: Core.CORE, coreLine: Core.coreLine, missingCore: Core.missingCore, enableCore: Core.enableCore, reloadCore: Core.reloadCore, openCommunityPlugins: Core.openCommunityPlugins },
  { KIND_KEYS: Kinds.KIND_KEYS, kindOptions: Kinds.kindOptions, toggleKind: Kinds.toggleKind, kindButtonLabel: Kinds.kindButtonLabel, popoverLeft: Kinds.popoverLeft, pageTitle },
  { TodayPanel: T.TodayPanel, goalDayText: T.goalDayText, PROMPTS: T.PROMPTS, projectActions: T.projectActions, projectWhy: T.projectWhy },
  { openInMain: UI.openInMain, listKeyTarget: UI.listKeyTarget, buttonName: UI.buttonName, aiName: UI.aiName, aiButton: UI.aiButton, isTruncated: UI.isTruncated, actionRow: UI.actionRow, contextOf: List.contextOf, rowLabel: List.rowLabel, barsHeader: List.barsHeader, ListPanel: List.ListPanel },
  { IDS: Suite.IDS, METHODS: Suite.METHODS, apiOf: Suite.apiOf, suiteOf: Suite.suiteOf, call: Suite.call, hasCommand: Suite.hasCommand,
    runCommand: Suite.runCommand, isOn: Suite.isOn },
  { DEFAULT_SETTINGS, OPENS_STORAGE_KEY, FocusView, IcorFocusPlugin, VIEW_TYPE_FOCUS, TABS },
  P,
  { FocusSide: Side.FocusSide, LiveIndex },
  { intake: Intake },
  { navItem: Nav.navItem, INBOX_VIEW: Nav.INBOX_VIEW, HOME_VIEW: Nav.HOME_VIEW, FocusInboxView, VIEW_TYPE_INBOX, InboxPanel: InboxPanelMod.InboxPanel, INBOX_PROMPT: InboxPanelMod.INBOX_PROMPT },
  { SETTINGS_COPY: Settings.COPY, IcorFocusSettingTab: Settings.IcorFocusSettingTab, settingsSearchRows: Settings.searchRows },
  /* the ICOR kit this copy of Focus carries */
  { IcorKit });

IcorFocusPlugin.__test = __test;

module.exports = IcorFocusPlugin;
module.exports.anchorOf = anchorOf;
};

/* ===== src/process.js ===== */
__focusModules["process"] = function (module, exports, require) {
/* TO PROCESS AND THIS QUARTER, AS DATA (2.6.0): the pure half of Focus's part of the daily page's side.
 *
 * Spec: "design - Daily page side section" (5 Dec 2026), section 4, and the earlier "design - Daily page and ICOR
 * flows", sections 5 and 7. Nothing here touches Obsidian or the DOM, so the gates test it:
 *
 *   - which lines of a daily note are still to process: a written line that was not carried on. A line is carried on
 *     when it ends with "→ [[…]]" (ICOR Objects' mark), with an inline object's embed ("… ![[…]]"), with ` #task`,
 *     ` #note` or another type's tag (the person asked for an object), when it is only a link (a task made in place),
 *     or when it is a done checkbox. The lines indented under a carried line went with it.
 *     2.14.2 (validation weeks 2 and 3, M1): ICOR Objects 1.22 makes a line into an object in place, and the line then
 *     ends in a link to it ("words [[Note|words]]") or holds its pill in the sentence: a line with a link or embed to a
 *     note made from this daily note (`madeFrom(target)`: the note's `from` or `linked_note` is this daily note, the
 *     daily note's `processed_into` lists it, or ICOR Objects' own record says so) is carried on too. A link the
 *     person wrote to a note that was not made here ("Lunch with [[Alex]]") leaves the line open.
 *   - the day before: the note of ctx.date shows the lines of the day before that date, never today's or later ones;
 *     the days before that (up to EARLIER_DAYS) are one count, "and 6 from earlier days".
 *   - Nothing to do: kept in Focus's data.json by the note's day and the line's words, never written into the note.
 *   - the quarter of a day, and the quarter's goals. */


const D = require('./dates');

/* How many days before the day before still count as "earlier days". */
const EARLIER_DAYS = 14;
/* Nothing-to-do marks older than this many days are let go. */
const SKIP_KEEP_DAYS = 120;
/* The tags that carry a line on, besides the schema's types (ids and labels). */
const CARRY_TAGS = ['task', 'speedy', 'note', 'journal', 'idea', 'project', 'goal', 'habit', 'topic', 'person', 'company', 'source', 'document', 'video', 'meeting', 'outline', 'draft'];

const LIST_MARK = /^(\s*)((?:[-*+]|\d+[.)])\s+)?(\[([ xX\-/])\]\s+)?/;
const CARRIED_MARK = /[→↗]\s*!?\[\[[^\]]+\]\]\s*$/;
const EMBED_END = /\S\s+!\[\[[^\]]+\]\]\s*$/;
const ONLY_LINK = /^!?\[\[[^\]]+\]\]$/;
const END_TAG = /(?:^|\s)#([\p{L}\p{N}_/-]+)\s*$/u;
/* Every link or embed in a line: its target (the note's name or path, without a heading, block or shown words). */
const ANY_LINK = /!?\[\[([^\]|#^]*)(?:[#^][^\]|]*)?(?:\|[^\]]*)?\]\]/g;

/* The targets of a line's links and embeds, in order. */
function linkTargetsOf(text) {
  const out = [];
  for (const m of String(text || '').matchAll(ANY_LINK)) { const t = m[1].trim(); if (t) out.push(t); }
  return out;
}

/* The set of tags that carry a line on: CARRY_TAGS plus the schema's type ids and labels, lower case. */
function carryTagsOf(schema) {
  const out = new Set(CARRY_TAGS);
  const types = schema && schema.types && typeof schema.types === 'object' ? schema.types : {};
  for (const [id, def] of Object.entries(types)) {
    out.add(String(id).toLowerCase());
    if (def && typeof def.label === 'string') out.add(def.label.toLowerCase().replace(/\s+/g, '-'));
  }
  return out;
}

/* The person's words of a line as the side shows them: without the list mark or checkbox, a link as its shown text. */
function wordsOf(raw) {
  return String(raw || '').replace(LIST_MARK, '').replace(/^>\s*/, '')
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2').replace(/\[\[([^\]]+)\]\]/g, (_m, t) => t.split('/').pop())
    .replace(/\s+/g, ' ').trim();
}

/* Whether one line (not a heading, not empty) was carried on. `tags`: carryTagsOf(schema). `madeFrom(target)`: whether
 * the note a link points to was made from this daily note (2.14.2); without it only the marks count. */
function isCarried(raw, tags, madeFrom) {
  const line = String(raw || '').trim();
  const m = LIST_MARK.exec(raw || '');
  if (m && m[4] && /[xX]/.test(m[4])) return true;
  if (CARRIED_MARK.test(line) || EMBED_END.test(line)) return true;
  const body = String(raw || '').replace(LIST_MARK, '').trim();
  if (ONLY_LINK.test(body)) return true;
  const t = END_TAG.exec(body);
  // The schema includes a review note type. A literal #review is still a follow-up until resolved.
  if (t && t[1].toLowerCase() !== 'review' && (tags || carryTagsOf(null)).has(t[1].toLowerCase())) return true;
  if (typeof madeFrom === 'function') {
    for (const target of linkTargetsOf(body)) { try { if (madeFrom(target)) return true; } catch (e) { /* unknown: open */ } }
  }
  return false;
}

/* The lines of a note still to process, in order: [{ line (0-based, in the whole file), text (the raw line, the key),
 * words (as shown) }]. Properties, headings, rules, code, comments, tables, embeds alone and empty items are not lines
 * of writing; the lines indented under a carried line went with it. */
function openLines(text, tags, madeFrom) {
  const lines = String(text || '').split('\n');
  const out = [];
  let i = 0;
  if (/^---\s*$/.test(lines[0] || '')) {
    const end = lines.findIndex((l, n) => n > 0 && /^(---|\.\.\.)\s*$/.test(l));
    if (end > 0) i = end + 1;
  }
  let fence = null;
  let comment = false;
  let carriedIndent = -1;
  const tagSet = tags || carryTagsOf(null);
  for (; i < lines.length; i++) {
    const raw = lines[i];
    const line = raw.trim();
    const f = /^(`{3,}|~{3,})/.exec(line);
    if (fence) { if (f && line.startsWith(fence)) fence = null; continue; }
    if (f) { fence = f[1]; continue; }
    if (comment) { if (line.includes('%%')) comment = false; continue; }
    if (line.startsWith('%%')) { if (!line.slice(2).includes('%%')) comment = true; continue; }
    if (!line) continue;
    const indent = raw.length - raw.replace(/^\s+/, '').length;
    if (carriedIndent >= 0) { if (indent > carriedIndent) continue; carriedIndent = -1; }
    if (/^#{1,6}\s/.test(line) || /^(-{3,}|\*{3,}|_{3,})$/.test(line) || /^\|/.test(line) || /^<!--/.test(line)) continue;
    if (isCarried(raw, tagSet, needsReview(raw) ? null : madeFrom)) { if (!/↗\s*\[\[[^\]]+\]\]\s*$/.test(line)) carriedIndent = indent; continue; }
    const words = wordsOf(raw);
    if (!words || ONLY_LINK.test(raw.replace(LIST_MARK, '').trim())) continue;
    out.push({ line: i, text: line, words });
  }
  return out;
}

/* ---- Nothing to do: { 'YYYY-MM-DD': ['the line', …] } in data.json ---- */

function isSkipped(skipped, day, text) {
  const list = skipped && skipped[day];
  return Array.isArray(list) && list.includes(String(text).trim());
}

/* A copy with the line set aside (Nothing to do). */
function skip(skipped, day, text) {
  const out = Object.assign({}, skipped || {});
  const list = Array.isArray(out[day]) ? out[day].slice() : [];
  const t = String(text).trim();
  if (!list.includes(t)) list.push(t);
  out[day] = list;
  return out;
}

/* A copy without the mark (Undo). */
function unskip(skipped, day, text) {
  const out = Object.assign({}, skipped || {});
  const t = String(text).trim();
  const list = (Array.isArray(out[day]) ? out[day] : []).filter((x) => x !== t);
  if (list.length) out[day] = list; else delete out[day];
  return out;
}

/* A copy without the marks of days long gone. */
function pruneSkipped(skipped, today, keep = SKIP_KEEP_DAYS) {
  const out = {};
  const oldest = D.addDaysKey(today, -keep);
  for (const [day, list] of Object.entries(skipped || {})) if (day >= oldest && Array.isArray(list) && list.length) out[day] = list.slice();
  return out;
}

/* ---- the plan of the section ---- */

/* The day before a day key. */
function dayBefore(date) { return D.addDaysKey(date, -1); }

/* What To process lists for the note of `date`, on `today`:
 *   notes:   (day) => text of that day's daily note, or null
 *   skipped: the Nothing-to-do marks
 *   madeFrom: (day) => (target) => whether that link's note was made from that day's note (2.14.2), or null
 * → { day, lines, earlier: [{ day, line, text, words }], earlierCount }. Lines of today or later are never listed. */
// Keep the raw line intact for navigation and undo.
function needsReview(raw) {
  return /^\s*(?:[-*+]|\d+[.)])\s+\[ \]\s+\S/.test(raw) || /(?:^|\s)#review\s*$/i.test(raw);
}

function processPlan({ date, today, notes, skipped, tags, madeFrom = null, earlierDays = EARLIER_DAYS, flaggedOnly = false }) {
  const context = [];
  const day = dayBefore(date);
  const read = (d) => {
    if (d >= today) return [];
    const text = notes(d);
    if (text == null) return [];
    return openLines(text, tags, typeof madeFrom === 'function' ? madeFrom(d) : null).filter((l) => !isSkipped(skipped, d, l.text)).map((l) => Object.assign({ day: d }, l));
  };
  const select = (d) => read(d).filter((line) => {
    if (!flaggedOnly || needsReview(line.text)) return true;
    context.push(line);
    return false;
  });
  const lines = select(day);
  const earlier = [];
  for (let n = 1; n <= earlierDays; n++) earlier.push(...select(D.addDaysKey(day, -n)));
  return { day, lines, earlier, earlierCount: earlier.length, ...(flaggedOnly ? { context } : {}) };
}

/* What the section says about itself: the count that asks for a decision ("3 to process"), or nothing. */
function processSummary(plan) {
  const n = plan && plan.lines ? plan.lines.length : 0;
  return n ? [{ text: `${n} to process`, role: 'decision', priority: 40 }] : [];
}

const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dateOfKey = (key) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(key || '')); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };

/* "Thu 3 Dec". */
function shortDay(key) { const d = dateOfKey(key); return d ? `${WD[d.getDay()]} ${d.getDate()} ${MO[d.getMonth()]}` : String(key || ''); }
/* "31 Dec". */
function dayMonth(key) { const d = dateOfKey(key); return d ? `${d.getDate()} ${MO[d.getMonth()]}` : ''; }

/* Where the lines come from, for the group head: "from yesterday", else "from Thu 3 Dec". */
function fromText(day, today) { return day === dayBefore(today) ? 'from yesterday' : `from ${shortDay(day)}`; }

/* The calm line when the day before has nothing left. */
function quietText(day, today) { return day === dayBefore(today) ? 'Yesterday\'s lines are all carried on.' : `The lines of ${shortDay(day)} are all carried on.`; }

/* "and 6 from earlier days". */
function earlierText(n) { return n === 1 ? 'and 1 from an earlier day' : `and ${n} from earlier days`; }

/* "5 sources not read yet". */
function sourcesText(n) { return n === 1 ? '1 source not read yet' : `${n} sources not read yet`; }

/* ---- this quarter ---- */

/* The quarter of a day key: { key: '2026-Q4', label: 'Q4', start, end }. */
function quarterOf(date) {
  const d = dateOfKey(date) || new Date();
  const q = Math.floor(d.getMonth() / 3) + 1;
  const y = d.getFullYear();
  const start = D.dayKeyOf(new Date(y, (q - 1) * 3, 1));
  const end = D.dayKeyOf(new Date(y, q * 3, 0));
  return { key: `${y}-Q${q}`, label: `Q${q}`, start, end };
}

const normQuarter = (v) => { const m = /^\s*(\d{4})\s*-?\s*Q([1-4])\s*$/i.exec(String(v == null ? '' : v)); return m ? `${m[1]}-Q${m[2]}` : null; };

/* The quarter's goals: those whose `quarter` is this one. In a vault where no goal has a `quarter` yet (the schema
 * before the change), the open goals whose target date falls in the quarter. Dropped goals are left out.
 * goals: [{ path, name, front }] → the same, in target-date order. */
function quarterGoals(goals, date) {
  const q = quarterOf(date);
  const live = (g) => !/^(dropped|abandoned)$/i.test(String((g.front || {}).status || ''));
  const anyQuarter = goals.some((g) => normQuarter((g.front || {}).quarter));
  const target = (g) => String((g.front || {}).target_date || '').slice(0, 10);
  const picked = anyQuarter
    ? goals.filter((g) => normQuarter((g.front || {}).quarter) === q.key)
    : goals.filter((g) => { const t = target(g); return t >= q.start && t <= q.end && !/^achieved$/i.test(String((g.front || {}).status || '')); });
  return picked.filter(live).sort((a, b) => (target(a) || '9999').localeCompare(target(b) || '9999') || String(a.name).localeCompare(String(b.name)));
}

/* "Carried by" words for a goal: "1 project · 1 habit", or "Not carried yet". */
function carriedText(projects, habits) {
  const out = [];
  if (projects) out.push(`${projects} ${projects === 1 ? 'project' : 'projects'}`);
  if (habits) out.push(`${habits} ${habits === 1 ? 'habit' : 'habits'}`);
  return out.length ? out.join(' · ') : 'Not carried yet';
}

/* The quarter group's end: "3 goals · 3 topics". */
function quarterEnd(goals, topics) {
  const out = [];
  if (goals) out.push(`${goals} ${goals === 1 ? 'goal' : 'goals'}`);
  if (topics) out.push(`${topics} ${topics === 1 ? 'topic' : 'topics'}`);
  return out.join(' · ');
}

function truthy(v) {
  if (v === true) return true;
  if (typeof v === 'string') return /^(true|yes|1)$/i.test(v.trim());
  return v === 1;
}

module.exports = {
  EARLIER_DAYS, SKIP_KEEP_DAYS, CARRY_TAGS, carryTagsOf, wordsOf, linkTargetsOf, isCarried, openLines, isSkipped, skip, unskip, pruneSkipped,
  dayBefore, processPlan, processSummary, shortDay, dayMonth, fromText, quietText, earlierText, sourcesText,
  quarterOf, quarterGoals, carriedText, quarterEnd, truthy,
};
};

/* ===== src/radial-layout.js ===== */
__focusModules["radial-layout"] = function (module, exports, require) {
/* THE CIRCULAR MAP'S LAYOUT (2.10.0, ICOR-59): pure geometry, no drawing.
 *
 * 5 Dec 2026: "this map view looks very confusing to me, while the previous circled graph view explained much
 * better what is closest to me right now bring it back but redesign it in an INKLINERL style". The design ("design -
 * Focus circular Map", 5 Dec) puts you in the centre, four rings of recency around you (Today, This week, 2 weeks,
 * Longer), one sector per area of life (a Key Element), and every item as a round type badge sized by attention. The
 * same input always gives the same picture, so an item keeps its place from one look to the next.
 *
 *   layout(model, { pitch, r0 })     sectors by item count (n^0.7), rings by recency, rows packed from the inside out
 *   fit(model, size)                 the largest pitch (28 … 16 px) whose circle fits; then grown to fill the room
 *                                    (2.14.0), or its rings shrunk to 55 % at most
 *   foldToFit(model, size)           2.16.0: a crowded circle folds the quiet items (then the least attended) into a
 *                                    count beside each area's name, so it always fits from 560 px
 *   buildRadial(model, size, state)  the whole picture: marks, sectors, rings, spokes, ring names, area names, leaders
 *   nearestIn(marks, from, key)      the arrow keys: the nearest item in that direction (45° cone, sideways counts double)
 *   nextArea(geom, from, dir)        ⌘↓ / ⌘↑: the most attended item of the next or previous area, clockwise
 *   overlapReport(geom)              the gate: no mark on a mark, no area name on an area name
 *
 * 2.14.0 (6 Dec 2026: "it could be bigger and there is no need to show the text inside the map but only the
 * icons as when I hover them it shows the preview"): no item names inside the circle any more (the name is in the
 * hover card and in Context), and the circle grows to fill the pane, marks with it, up to MARK_MAX.
 *
 * `mw(text, weight, size)` measures a name (12 px unless `size` says otherwise: the area names are 13.5 px); the view passes a canvas measure, the gates a fixed-width stand-in. The
 * model: { items: [{ id, path, name, type, day, score, who, sector, drift, tier, entity, keyElement }], areas: [{ key,
 * name, share }], noneShare, range }. `sector` is the Key Element's path ('' for Not connected). */


const TAU = Math.PI * 2;
/* the gap at 12 o'clock that holds the rings' names */
const SPINE = 0.56;
const RING_NAMES = ['Today', 'This week', '2 weeks', 'Longer'];
const PITCHES = [28, 26, 24, 22, 20, 18, 16];
/* the first ring starts outside your disc (36 px) */
const R0 = 64;
const YOU_R = 36;
/* 2.10.1 (Forge, 5 Dec: the circle at the widths people use, from 560 px): when the circle does not fit at 16 px, its
   geometry shrinks (the rings, never the names, which stay 12 and 13.5 px), down to this; below it, the list */
const MIN_GEOM = 0.55;
const MIN_SCALE = MIN_GEOM;
/* the area names' columns: full names, cut names, compact names (no share: it is in the tooltip and in Context) */
const NAME_TIERS = [{ room: 230, minPitch: 22, compact: false }, { room: 170, minPitch: 18, compact: false }, { room: 104, minPitch: 16, compact: true }];
const NAME_ROOM = NAME_TIERS[0].room;
/* below this pane width there is no circle (a container query in the CSS says the same) */
const NARROW = 560;
/* the stage is the pane less its padding */
const STAGE_INSET = 24;
/* a mark's size: a pitch less this many px, so neighbours never touch */
const SHRINK = { lit: 2, plain: 6, quiet: 8, drift: 8 };
/* 2.14.0: the circle grows into the room it has (every distance by the same factor, so nothing that did not touch can
   touch), at most this much; a mark grows with it to MARK_MAX px */
const GROW_MAX = 2.4;
const MARK_MAX = 44;
/* an area's name is drawn at the UI size, 13.5 px */
const AREA_PX = 13.5;

/* Which ring a day falls in: today, 1 to 7 days, 8 to 13, 14 and more. Pure. */
function ringOf(day) { return day <= 0 ? 0 : day <= 7 ? 1 : day <= 13 ? 2 : 3; }

/* The sectors in order: the areas with items (busiest first), then the areas with none, then Not connected. Pure. */
function sectorOrder(model) {
  const counts = new Map();
  for (const it of model.items) counts.set(it.sector, (counts.get(it.sector) || 0) + 1);
  const busy = model.areas.filter((a) => counts.get(a.key)).sort((a, b) => b.share - a.share || String(a.name).localeCompare(String(b.name)));
  const zero = model.areas.filter((a) => !counts.get(a.key));
  /* 2.16.0: what a crowded circle folded into its area's count (foldToFit): { quiet, more } */
  const folded = model.folded || null;
  const f = (key) => (folded && folded.get(key)) || null;
  /* an area whose items are all folded keeps its share and its name (it had attention), with a narrow sector */
  const zeroKind = (a) => (a.share > 0 && f(a.key) && f(a.key).more ? 'area' : 'gap');
  const order = busy.map((a) => ({ key: a.key, name: a.name, share: a.share, kind: 'area', count: counts.get(a.key), folded: f(a.key) }))
    .concat(zero.map((a) => ({ key: a.key, name: a.name, share: zeroKind(a) === 'area' ? a.share : 0, kind: zeroKind(a), count: 0, folded: f(a.key) })));
  if (counts.get('') || (f('') && f('').more)) order.push({ key: '', name: 'Not connected', share: model.noneShare || 0, kind: 'none', count: counts.get('') || 0, folded: f('') });
  return order;
}

/* A sector's angle grows with its items, but slower than linear, so a small area keeps room near the centre and Not
   connected cannot swallow the circle; an area with none keeps a narrow sector. Pure. */
function sectorUnits(n, kind) { return kind === 'gap' ? 1.5 : Math.max(2.6, Math.pow(n, 0.7)); }

/* Items most attended first, then the more recent, then by path: the same order every time. */
function byAttention(a, b) { return (b.score - a.score) || (a.day - b.day) || (a.path < b.path ? -1 : a.path > b.path ? 1 : 0); }

/* Sectors, rings and each item's place ({ a, r }). Rows step a full pitch, so no two marks can touch. Pure. */
function layout(model, opt) {
  const pitch = opt.pitch, rowStep = opt.rowStep || pitch;
  const order = sectorOrder(model);
  const units = order.map((s) => (opt.units || sectorUnits)(s.count, s.kind));
  const sum = units.reduce((a, b) => a + b, 0) || 1;
  let at = -Math.PI / 2 + SPINE / 2;
  order.forEach((s, i) => { const span = (TAU - SPINE) * units[i] / sum; s.a0 = at; s.a1 = at + span; s.mid = at + span / 2; at += span; });
  const bucket = new Map();
  for (const it of model.items) {
    const k = it.sector + '\n' + ringOf(it.day);
    if (!bucket.has(k)) bucket.set(k, []);
    bucket.get(k).push(it);
  }
  const rings = [];
  const pos = new Map();
  let R = opt.r0 || R0;
  for (let k = 0; k < 4; k++) {
    let usedRows = 0;
    let count = 0;
    for (const s of order) {
      const list = (bucket.get(s.key + '\n' + k) || []).slice().sort(byAttention);
      count += list.length;
      let row = 0, idx = 0;
      const span = s.a1 - s.a0;
      while (idx < list.length) {
        const r = R + pitch / 2 + 4 + row * rowStep;
        const cap = Math.floor((span * r - pitch * 0.35) / pitch);
        if (cap >= 1) {
          const take = list.slice(idx, idx + cap);
          const step = Math.min(span / take.length, (pitch * 1.18) / r);
          /* the most attended at the middle of the sector, the rest outward to both sides */
          const slots = take.map((_, j) => s.mid + (j - (take.length - 1) / 2) * step)
            .sort((a, b) => Math.abs(a - s.mid) - Math.abs(b - s.mid) || a - b);
          take.forEach((it, j) => pos.set(it.id, { a: slots[j], r, ring: k }));
          idx += take.length;
        }
        row++;
        if (row > 60) break;
      }
      if (list.length) usedRows = Math.max(usedRows, row);
    }
    const w = usedRows ? (usedRows - 1) * rowStep + pitch + 10 : 30;
    rings.push({ k, inner: R, outer: R + w, name: RING_NAMES[k], count });
    R += w;
  }
  return { order, rings, pos, outer: R, pitch };
}

/* The room the circle has in a pane: half the height, and half the width less the area names' columns. Pure. */
/* 22 px of the half height stay free: the lowest area name (its middle up to 10 px past the circle, 20 px tall) ends
   inside the pane, now that the circle fills it and sits in the middle (2.14.0) */
function roomOf(size, nameRoom = NAME_ROOM) { return Math.min(size.h / 2 - 22, size.w / 2 - nameRoom); }

/* How the circle fits a pane (2.10.1): full area names with the largest pitch down to 22 px; then cut names down to
   18 px; then compact names down to 16 px; then, at 16 px, the rings' geometry shrinks (marks with it, the names
   never), to 55 % at most. `g` is that shrink, `compact` the compact names and the smaller label budget. `ok` false
   (narrower than 560 px, or past 55 %): the list. `scale` stays 1: the drawing is never scaled as a picture. Pure. */
function fit(model, size) {
  const cache = new Map();
  const at = (pitch) => { if (!cache.has(pitch)) cache.set(pitch, layout(model, { pitch })); return cache.get(pitch); };
  const wide = size.w >= NARROW - STAGE_INSET;
  for (const t of NAME_TIERS) {
    const room = roomOf(size, t.room);
    for (const pitch of PITCHES) {
      if (pitch < t.minPitch) break;
      const L = at(pitch);
      if (L.outer <= room) return { L, pitch, g: 1, grow: Math.max(1, Math.min(GROW_MAX, room / L.outer)), scale: 1, compact: t.compact, nameRoom: t.room, ok: wide };
    }
  }
  const last = NAME_TIERS[NAME_TIERS.length - 1];
  const L = at(PITCHES[PITCHES.length - 1]);
  const room = roomOf(size, last.room);
  const g = (room - R0) / (L.outer - R0);
  return { L, pitch: L.pitch, g: Math.min(1, g), grow: 1, scale: 1, compact: true, nameRoom: last.room, ok: wide && g >= MIN_GEOM };
}

/* THE CROWDED CIRCLE (2.16.0, ICOR-83: five years of goals and projects found no room at 980 px, and the Map fell back
   to Groups). When everything does not fit, the circle keeps what had attention in the range and folds the rest into a
   count beside its area's name: first the quiet ones (the goals, projects and habits nothing touched in the range),
   then, only if that is still too many, the least attended, never an area's most attended one, until the rings need no
   shrinking (a mark keeps its icon and its own spot to click). A model that fits as
   it is comes back as it is (a small vault looks as it always did). `model.folded` is then a Map: area key ->
   { quiet, more }. Pure: the same model and size always fold the same way. */
function foldToFit(model, size) {
  const wide = size.w >= NARROW - STAGE_INSET;
  const first = fit(model, size);
  if (first.ok || !wide) return { model, fit: first };
  const count = (gone) => {
    const out = new Map();
    for (const it of gone) {
      const k = it.sector || '';
      if (!out.has(k)) out.set(k, { quiet: 0, more: 0 });
      out.get(k)[it.drift ? 'quiet' : 'more'] += 1;
    }
    return out;
  };
  const make = (keep, gone) => Object.assign({}, model, { items: keep, folded: count(gone), foldedCount: gone.length });
  const active = model.items.filter((i) => !i.drift);
  const quiet = model.items.filter((i) => i.drift);
  /* once folding, fold until the rings need no shrinking (marks keep their icons, a click lands on its mark) */
  const good = (f) => f.ok && f.g >= 1;
  const m1 = make(active, quiet);
  const f1 = fit(m1, size);
  if (good(f1)) return { model: m1, fit: f1 };
  /* still too many: keep each area's most attended item, then the most attended of the rest, as many as fit */
  const ranked = active.slice().sort(byAttention);
  const lead = new Set();
  const seen = new Set();
  for (const it of ranked) { const k = it.sector || ''; if (!seen.has(k)) { seen.add(k); lead.add(it.id); } }
  const rest = ranked.filter((it) => !lead.has(it.id));
  const leads = ranked.filter((it) => lead.has(it.id));
  const withN = (n) => {
    const keepIds = new Set(leads.map((i) => i.id).concat(rest.slice(0, n).map((i) => i.id)));
    return make(model.items.filter((i) => !i.drift && keepIds.has(i.id)), model.items.filter((i) => i.drift || !keepIds.has(i.id)));
  };
  const m0 = withN(0);
  const f0 = fit(m0, size);
  if (!good(f0)) return f1.ok ? { model: m1, fit: f1 } : { model: m0, fit: f0 };
  let best = { model: m0, fit: f0 };
  let lo = 1, hi = rest.length;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const m = withN(mid);
    const f = fit(m, size);
    if (good(f)) { best = { model: m, fit: f }; lo = mid + 1; } else hi = mid - 1;
  }
  return best;
}

/* "+ 42 quiet", "+ 12 more": what an area's name says it folded. Pure. */
function foldedText(folded) {
  if (!folded || !(folded.quiet + folded.more)) return '';
  const n = folded.quiet + folded.more;
  return folded.more ? `+ ${n} more` : `+ ${n} quiet`;
}

/* The same in words, for the tooltip and a screen reader: "42 not touched in the range, not drawn". Pure. */
function foldedWords(folded) {
  if (!folded) return '';
  const bits = [];
  if (folded.more) bits.push(`${folded.more} less attended`);
  if (folded.quiet) bits.push(`${folded.quiet} not touched in the range`);
  return bits.length ? `${bits.join(' and ')} not drawn` : '';
}

/* A layout with its rings shrunk by `g` outside your disc (r' = R0 + (r - R0)·g), angles kept: spacing along an arc
   and between rows shrinks by at least `g`, so marks shrunk by `g` still never touch. Pure. */
function shrinkLayout(L, g) {
  if (g >= 1) return L;
  const r = (x) => R0 + (x - R0) * g;
  const pos = new Map();
  for (const [k, p] of L.pos) pos.set(k, { a: p.a, r: r(p.r), ring: p.ring });
  return { order: L.order, rings: L.rings.map((x) => Object.assign({}, x, { inner: r(x.inner), outer: r(x.outer) })), pos, outer: r(L.outer), pitch: L.pitch };
}

/* A layout grown by `k` (2.14.0): every radius times `k`, angles kept, so every distance between two marks grows by
   exactly `k` and marks grown by up to `k` still never touch. Pure. */
function growLayout(L, k) {
  if (!(k > 1)) return L;
  const pos = new Map();
  for (const [id, p] of L.pos) pos.set(id, { a: p.a, r: p.r * k, ring: p.ring });
  return { order: L.order, rings: L.rings.map((x) => Object.assign({}, x, { inner: x.inner * k, outer: x.outer * k })), pos, outer: L.outer * k, pitch: L.pitch };
}

/* A name cut to `maxW` with "…", at the end of a word when that loses fewer than four letters. Pure. */
function truncate(text, maxW, mw) {
  const s = String(text || '');
  if (mw(s) <= maxW) return s;
  let lo = 1, hi = s.length;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (mw(s.slice(0, mid).trimEnd() + '…') <= maxW) lo = mid; else hi = mid - 1; }
  const sp = s.lastIndexOf(' ', lo);
  if (sp > 4 && lo - sp - 1 < 4) lo = sp;
  return s.slice(0, lo).trimEnd() + '…';
}

/* The area names in two columns beside the circle (never above or below it), pushed apart to at least 28 px, each as
   close to the circle as its height allows, tied to its sector by a hairline when it had to move. `countOf(key)`:
   with a who filter, the count of what is shown instead of the share. Pure. */
function placeAreaNames(order, outer, mw, countOf, pct, half, compact = false, maxName = 150) {
  const GAP = 28;
  const OFF = compact ? 14 : 20;
  const share = pct || ((x) => (x > 0 && x < 0.005 ? '<1%' : Math.round(x * 100) + '%'));
  const out = order.map((s) => {
    const nm = truncate(s.name, maxName, (t) => mw(t, 500, AREA_PX));
    const full = s.kind === 'gap' || (!countOf && !(s.share > 0) && s.kind === 'area') ? 'none' : countOf ? String(countOf(s.key)) : share(s.share);
    /* compact: the share moves to the tooltip and Context; the area with no attention keeps "none" */
    const pc = compact && full !== 'none' ? '' : full;
    /* 2.16.0: what the area folded ("+ 42 quiet"), after its share */
    const fold = foldedText(s.folded);
    const w = Math.ceil(20 + 8 + mw(nm, 500, AREA_PX) + (pc ? 8 + mw(pc, 400, 12) : 0) + (fold ? 8 + mw(fold, 400, 12) : 0) + (s.marker ? 12 : 0));
    const c = Math.cos(s.mid), sn = Math.sin(s.mid);
    return { s, nm, pc, fold, share: full, w, h: 20, side: c >= 0 ? 'r' : 'l', ax: c * (outer + 2), ay: sn * (outer + 2), y0: sn * (outer + 12) };
  });
  for (const side of ['l', 'r']) {
    const list = out.filter((o) => o.side === side).sort((a, b) => a.y0 - b.y0);
    let last = -1e9;
    for (const o of list) { o.cy = Math.max(o.y0, last + GAP); last = o.cy; }
    const over = list.length ? list[list.length - 1].cy - (outer + 10) : 0;
    if (over > 0) { let next = 1e9; for (let i = list.length - 1; i >= 0; i--) { list[i].cy = Math.min(list[i].cy - over, next - GAP); next = list[i].cy; } }
  }
  for (const o of out) {
    const dy = Math.min(Math.abs(o.cy), outer);
    const x = Math.max(Math.sqrt(Math.max(0, outer * outer - dy * dy)) + OFF, outer * 0.72 + OFF);
    /* never past the pane's edge: a long name is cut further (the whole name is in the tooltip) */
    if (half && x + o.w > half) {
      const fixed = 20 + 8 + (o.pc ? 8 + mw(o.pc, 400, 12) : 0) + (o.fold ? 8 + mw(o.fold, 400, 12) : 0) + (o.s.marker ? 12 : 0);
      o.nm = truncate(o.s.name, Math.max(40, half - x - fixed), (t) => mw(t, 500, AREA_PX));
      o.w = Math.ceil(fixed + mw(o.nm, 500, AREA_PX));
    }
    o.cut = o.nm !== o.s.name;
    o.x = o.side === 'r' ? x : -x - o.w;
    o.y = o.cy - 10;
    o.ex = o.side === 'r' ? o.x - 4 : o.x + o.w + 4;
    o.moved = Math.hypot(o.ex - o.ax, o.cy - o.ay) > 22;
  }
  return out;
}

/* The whole picture for a model in a pane of `size` ({ w, h }), with `state` ({ who, sel }): the scale, the world's
   size and centre, the sectors, rings, spokes, ring names, area names and leaders, and every mark (no item names: 2.14.0).
   Returns { ok: false } when the circle cannot fit. `marker`: the key of the area that wears the view's
   one marker dot. Pure. */
function buildRadial(model, size, state, mw, opts = {}) {
  const st = Object.assign({ who: 'all', sel: null }, state || {});
  const folding = foldToFit(model, size);
  const f = folding.fit;
  if (!f.ok) return { ok: false, scale: f.scale, pitch: f.pitch, g: f.g };
  model = folding.model;
  const { pitch, scale, g, compact } = f;
  const grow = f.grow || 1;
  const L = growLayout(shrinkLayout(f.L, g), grow);
  const W = size.w / scale, H = size.h / scale;
  const cx = Math.round(W / 2), cy = Math.floor(H / 2);
  for (const s of L.order) s.marker = !!opts.marker && s.key === opts.marker;
  const inner = L.rings[0].inner - 6;
  const sectors = L.order.map((s) => Object.assign({}, s, {
    r0: inner, r1: L.outer,
    a0d: s.a0 + (s.kind === 'gap' ? 0.012 : 0), a1d: s.a1 - (s.kind === 'gap' ? 0.012 : 0),
  }));
  const spokes = [];
  L.order.forEach((s, i) => {
    const prevNone = s.kind === 'none' || (L.order[i - 1] && L.order[i - 1].kind === 'none');
    spokes.push({ a: s.a0, r0: inner, r1: L.outer, none: prevNone });
  });
  const lastS = L.order[L.order.length - 1];
  if (lastS) spokes.push({ a: lastS.a1, r0: inner, r1: L.outer, none: lastS.kind === 'none' });
  const ringBoxes = L.rings.map((r) => {
    const rc = (r.inner + r.outer) / 2;
    const w = mw(r.name, 500) + 24;
    return { id: 'ring' + r.k, k: r.k, rc, x: -w / 2, y: -rc - 14, w, h: 24 };
  });
  const countOf = st.who === 'all' ? null : (k) => model.items.filter((i) => !i.drift && i.sector === k && i.who === st.who).length;
  const areaNames = placeAreaNames(L.order, L.outer, mw, countOf, opts.pct, W / 2 - 8, compact, f.nameRoom >= NAME_ROOM ? 150 : 104);
  const marks = [];
  for (const it of model.items) {
    const p = L.pos.get(it.id);
    if (!p) continue;
    /* shrunk with the rings, but as large as the spacing allows up to 9 px; under 10 px the view draws a plain dot */
    const base = Math.max((pitch - (SHRINK[it.tier] || SHRINK.plain)) * g, Math.min(pitch * g - 2, 9));
    /* grown with the circle (2.14.0), never past MARK_MAX nor its own share of the grown spacing */
    const d = Math.round(Math.min(base * grow, Math.max(base, MARK_MAX)) * 10) / 10;
    const dim = st.who !== 'all' && (it.drift || it.who !== st.who);
    marks.push({ id: it.id, path: it.path, name: it.name, item: it, a: p.a, r: p.r, ring: p.ring, x: Math.cos(p.a) * p.r, y: Math.sin(p.a) * p.r, d, rad: d / 2, tier: it.tier, dim });
  }
  return { ok: true, pitch, scale, g, grow, compact, W, H, cx, cy, order: L.order, rings: L.rings, outer: L.outer, inner, sectors, spokes, ringBoxes, areaNames, marks, who: st.who,
    folded: model.foldedCount || 0, model };
}

const ARROWS = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

/* The arrow keys: the nearest mark in that direction on screen, within 45° either side of the arrow, sideways
   distance counted double. Dimmed marks are skipped. `from` is a mark or any point { x, y }. Null when none. Pure. */
function nearestIn(marks, from, key) {
  const v = ARROWS[key];
  if (!v || !from) return null;
  let best = null, bd = Infinity;
  for (const mk of marks) {
    if (mk === from || mk.dim || (from.id && mk.id === from.id)) continue;
    const dx = mk.x - from.x, dy = mk.y - from.y;
    const along = dx * v[0] + dy * v[1], side = Math.abs(dx * v[1] - dy * v[0]);
    if (along <= 0 || side > along) continue;
    const d = along + side * 2;
    if (d < bd || (d === bd && best && mk.id < best.id)) { bd = d; best = mk; }
  }
  return best;
}

/* The most attended shown mark of all (Home), or in one sector. Pure. */
function topMark(marks, sector) {
  let best = null;
  for (const m of marks) {
    if (m.dim || (sector !== undefined && m.item.sector !== sector)) continue;
    if (!best || byAttention(m.item, best.item) < 0) best = m;
  }
  return best;
}

/* ⌘↓ / ⌘↑: the most attended mark of the next (dir 1) or previous (-1) area that has one shown, clockwise. `from` a
   mark, or a sector key as a string. Pure. */
function nextArea(geom, from, dir) {
  const order = geom.order.map((s) => s.key);
  const cur = typeof from === 'string' ? from : (from && from.item ? from.item.sector : null);
  let i = cur == null ? -1 : order.indexOf(cur);
  for (let n = 0; n < order.length; n++) {
    i = (i + (dir < 0 ? -1 : 1) + order.length) % order.length;
    const m = topMark(geom.marks, order[i]);
    if (m) return m;
  }
  return null;
}

/* The gate: every overlap in a picture, as words; and how many shown marks the arrows reach from the first. There are
   no item names on the circle (2.14.0): its names are the ring names and the area names beside it. Pure. */
function overlapReport(geom) {
  const out = [];
  const marks = geom.marks.filter((m) => !m.dim);
  const strict = (a, b, pad = 0) => Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) > pad && Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > pad;
  for (let i = 0; i < marks.length; i++) {
    for (let j = i + 1; j < marks.length; j++) {
      const a = marks[i], b = marks[j];
      if (Math.hypot(a.x - b.x, a.y - b.y) < a.rad + b.rad - 0.5) out.push(`mark on mark: ${a.name} / ${b.name}`);
    }
  }
  const areaBoxes = geom.areaNames.map((o) => ({ x: o.x, y: o.y, w: o.w, h: o.h, name: o.nm }));
  for (const m of marks) for (const a of areaBoxes) if (strict({ x: m.x - m.rad, y: m.y - m.rad, w: m.d, h: m.d }, a, 1)) out.push(`mark on area: ${m.name} / ${a.name}`);
  for (let i = 0; i < areaBoxes.length; i++) for (let j = i + 1; j < areaBoxes.length; j++) if (strict(areaBoxes[i], areaBoxes[j])) out.push(`area on area: ${areaBoxes[i].name}`);
  const seen = new Set();
  if (marks.length) {
    const q = [marks[0]];
    seen.add(marks[0].id);
    while (q.length) {
      const c = q.shift();
      for (const k of Object.keys(ARROWS)) { const n = nearestIn(marks, c, k); if (n && !seen.has(n.id)) { seen.add(n.id); q.push(n); } }
    }
  }
  return { problems: [...new Set(out)], reachable: seen.size, shown: marks.length };
}

/* An SVG arc and a ring sector's outline, for the drawing. Pure. */
function arcPath(r, a0, a1) {
  const x0 = Math.cos(a0) * r, y0 = Math.sin(a0) * r, x1 = Math.cos(a1) * r, y1 = Math.sin(a1) * r;
  return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r.toFixed(2)} ${r.toFixed(2)} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}
function wedgePath(r0, r1, a0, a1) {
  const p = (r, a) => `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
  const big = a1 - a0 > Math.PI ? 1 : 0;
  return `M${p(r0, a0)}L${p(r1, a0)}A${r1.toFixed(2)} ${r1.toFixed(2)} 0 ${big} 1 ${p(r1, a1)}L${p(r0, a1)}A${r0.toFixed(2)} ${r0.toFixed(2)} 0 ${big} 0 ${p(r0, a0)}Z`;
}

/* A name measure for the gates (and a fallback without a canvas): about the width of Instrument Sans at 12 px. */
const NARROW_CH = new Set("ilI.,:;'|!"), WIDE_CH = new Set('mwMW@');
function approxMeasure(s, w, size = 12) {
  let n = 0;
  for (const ch of String(s || '')) {
    const c = ch.charCodeAt(0);
    n += NARROW_CH.has(ch) ? 3.2 : WIDE_CH.has(ch) ? 9.6 : (c >= 65 && c <= 90) || (c >= 48 && c <= 57) ? 7.6 : ch === ' ' ? 3.4 : 6.3;
  }
  return n * (w >= 600 ? 1.04 : 1) * (size / 12);
}

module.exports = {
  AREA_PX, MIN_GEOM, NAME_TIERS, STAGE_INSET, shrinkLayout, growLayout, GROW_MAX, MARK_MAX, SPINE, RING_NAMES, PITCHES, R0, YOU_R, MIN_SCALE, NARROW, NAME_ROOM,
  ringOf, sectorOrder, sectorUnits, layout, roomOf, fit, foldToFit, foldedText, foldedWords, truncate, placeAreaNames, buildRadial,
  nearestIn, topMark, nextArea, overlapReport, arcPath, wedgePath, approxMeasure, byAttention,
};
};

/* ===== src/radial.js ===== */
__focusModules["radial"] = function (module, exports, require) {
/* THE CIRCULAR MAP, DRAWN (2.10.0, ICOR-59).
 *
 * 5 Dec 2026: "the previous circled graph view explained much better what is closest to me right now bring it
 * back but redesign it in an INKLINERL style". You in the centre, distance as time (Today, This week, 2 weeks,
 * Longer), one sector per area of life, every item a round type badge sized by attention (src/radial-layout.js lays it
 * out, pure). Drawing: SVG for the sectors, rings, spokes, ring names and leaders (about 40 elements); absolutely placed
 * HTML for marks, names and area names, so marks get real focus and real labels. One layout per model change or
 * resize, never per frame: no simulation, no animation loop. A selection only places the names again.
 *
 * Marks are the view's items (host.addItem). 2.14.0 (6 Dec 2026): icons only inside the circle, no names (the
 * name is in the hover card and in Context); a person or a company shows its `image` (a round photo, a rounded logo)
 * in its type's ring, else its type's icon. A click opens the item in the main area (and Context follows quietly);
 * ⌘-click opens it in a new tab. The keyboard: the arrows go to the nearest item in that direction (nearestIn), ⌘↓ /
 * ⌘↑ (Alt on Windows) to the next or previous area, Home to the most attended; the focused item shows the same card,
 * and Enter opens it. Hover (350 ms) shows a floating card ("Click to open"); holding ⌘ (Ctrl) swaps it for
 * Obsidian's own page preview in the same place, never both; letting go of ⌘ or leaving the item closes the preview.
 * A who filter dims, it never moves: what does not match fades in place and takes no clicks or keys. The type colours
 * are on the badges only. The view's one marker is the dot before the area that got no attention. */


/* global IcorKit: the ICOR kit, at the top of main.js */
const { setIcon, Platform } = require('obsidian');
const S = require('./schema');
const B = require('./board');
const RL = require('./radial-layout');

const SVG_NS = 'http://www.w3.org/2000/svg';
const HOVER_MS = 350;
const CARD_W = 264;
const CARD_H = 120;
/* The preview key: ⌘ on a Mac, Ctrl elsewhere (Obsidian's Mod). */
const MAC = !Platform || Platform.isMacOS !== false;
const MOD_KEY = MAC ? 'Meta' : 'Control';
const modOf = (e) => !!(e && (MAC ? e.metaKey : e.ctrlKey));
const IMAGE_EXT = /\.(png|jpe?g|gif|webp|avif|svg|bmp)$/i;

/* The link target in an `image` property: "[[a.png]]", "![[a.png|x]]", "[x](a.png)", "a.png", or the first of a list.
   Null when there is none. Pure. */
function imageTarget(v) {
  if (Array.isArray(v)) v = v.find((x) => typeof x === 'string' && x.trim());
  if (typeof v !== 'string') return null;
  const t = v.trim();
  if (!t) return null;
  const wiki = /^!?\[\[([^\]|#]+)(?:[#|][^\]]*)?\]\]$/.exec(t);
  if (wiki) return wiki[1].trim() || null;
  const md = /^!?\[[^\]]*\]\(<?([^)>]+)>?\)$/.exec(t);
  const out = (md ? md[1] : t).trim();
  return /^[a-z]+:\/\//i.test(out) ? null : out || null;
}

/* A person's photo or a company's logo (2.14.0): the note's `image` property, read from the metadata cache and
   resolved like a link, as a resource URL; null for any other type, or when there is none. No plugin needed. */
function imageOf(host, path, type) {
  const schema = host.plugin && host.plugin.schema || null;
  const kind = S.isKindOf(schema, type, S.T.person) ? 'person' : S.isKindOf(schema, type, S.T.company) ? 'company' : null;
  if (!kind) return null;
  const app = host.app;
  try {
    const file = app.vault.getAbstractFileByPath(path);
    const fm = file && app.metadataCache.getFileCache(file);
    /* Obsidian's own reading of the property's link first (frontmatterLinks), then the value itself */
    const fl = fm && Array.isArray(fm.frontmatterLinks) ? fm.frontmatterLinks.find((l) => l && (l.key === 'image' || /^image\.\d+$/.test(String(l.key)))) : null;
    const target = (fl && fl.link) || imageTarget(fm && fm.frontmatter ? fm.frontmatter.image : null);
    if (!target) return null;
    const clean = String(target).replace(/^\/+/, '').replace(/[#|].*$/, '');
    const img = app.metadataCache.getFirstLinkpathDest(clean, path) || app.vault.getAbstractFileByPath(clean);
    if (!img || !img.path || !IMAGE_EXT.test(img.path)) return null;
    return { kind, src: app.vault.getResourcePath(img) };
  } catch (e) { return null; }
}

/* An item's picture inside its badge: the photo or logo over the icon (the icon stays as the fallback when it does not
   load). */
function putImage(badge, im, mark) {
  if (!badge || !im) return;
  const shape = im.kind === 'company' ? 'is-logo' : 'is-photo';
  badge.addClass('ifocus-has-img');
  badge.addClass(shape);
  if (mark) mark.addClass(shape);
  const img = badge.createEl('img', { cls: 'ifocus-img' });
  img.setAttr('alt', '');
  img.setAttr('draggable', 'false');
  /* a picture that does not load: back to the type's round icon, every class with it */
  img.addEventListener('error', () => { img.remove(); badge.removeClass('ifocus-has-img'); badge.removeClass(shape); if (mark) mark.removeClass(shape); });
  img.src = im.src;
}

/* A 12 px name measured as the view draws it (the theme's body font); the gates' stand-in without a canvas. */
function measurer(el) {
  const doc = el.ownerDocument;
  let ctx = null;
  try { const c = doc.createElement('canvas'); ctx = c.getContext ? c.getContext('2d') : null; } catch (e) { ctx = null; }
  if (!ctx || typeof ctx.measureText !== 'function') return RL.approxMeasure;
  const win = doc.defaultView;
  let family = 'system-ui, sans-serif';
  try { family = (win && win.getComputedStyle ? win.getComputedStyle(el).fontFamily : '') || family; } catch (e) { /* the default */ }
  const cache = new Map();
  return (s, w = 500, size = 12) => {
    const k = w + '\n' + size + '\n' + s;
    if (cache.has(k)) return cache.get(k);
    ctx.font = `${w} ${size}px ${family}`;
    const v = ctx.measureText(String(s)).width;
    cache.set(k, v);
    return v;
  };
}

function svgEl(parent, tag, attrs) {
  const e = parent.ownerDocument.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs || {})) e.setAttribute(k, String(v));
  parent.appendChild(e);
  return e;
}

class RadialMap {
  /* `host` is the Focus view; `parent` the Map panel's root. */
  constructor(host, parent) {
    this.host = host;
    this.root = parent.createDiv('ifocus-radial');
    this.stage = this.root.createDiv('ifocus-radial-stage');
    this.legend = this.root.createDiv('ifocus-radial-legend');
    this.geom = null;
    this.byId = new Map();
    this.hoverTimer = null;
    this.hoverMk = null;
    this.previewing = false;
    this.uid = Math.random().toString(36).slice(2, 8);
    /* ⌘ (Ctrl) pressed or let go while an item is under the pointer: the page preview in the card's place, or back */
    const win = this.root.ownerDocument.defaultView;
    /* ⌘ under the pointer, or on the keyboard's item while its card shows */
    this.onKeyDown = (e) => {
      if (e.key !== MOD_KEY || this.previewing) return;
      /* only a mark that is on screen: under the pointer now, or the keyboard's with its card showing (a Map hidden
         under a resting pointer must never pop a preview at ⌘S in a note) */
      const mouse = this.hoverMk && this.live(this.hoverMk, true) ? this.hoverMk : null;
      const key = !mouse && this.cardFrom === 'key' && this.card && this.card.isConnected && this.hoverId ? this.byId.get(this.hoverId) : null;
      if (!mouse) this.hoverMk = null;
      const mk = mouse || (key && this.live(key, false) ? key : null);
      if (mk) { this.previewFrom = mouse ? 'mouse' : 'key'; this.preview(mk, e); }
    };
    this.onKeyUp = (e) => {
      if (e.key !== MOD_KEY || !this.previewing) return;
      const key = this.previewFrom === 'key';
      const back = key && this.previewId ? this.byId.get(this.previewId) : this.hoverMk;
      this.closePreview();
      if (back && this.live(back, !key)) this.showCard(back, key ? 'key' : 'mouse');
    };
    this.onBlurWin = () => { this.closePreview(); };
    if (win && win.addEventListener) {
      win.addEventListener('keydown', this.onKeyDown, true);
      win.addEventListener('keyup', this.onKeyUp, true);
      win.addEventListener('blur', this.onBlurWin);
      this.keyWin = win;
    }
  }

  /* A mark that is drawn and shown (the Map's tab in front); `hover`: the pointer is on it now. */
  live(mk, hover) {
    const el = mk && this.markEls && this.markEls.get(mk.id);
    if (!el || !el.isConnected || !this.root.isConnected || this.root.hasClass('is-hidden')) return false;
    if (el.offsetParent === null && typeof el.offsetParent !== 'undefined') return false;
    if (!hover) return true;
    try { return el.matches(':hover'); } catch (e) { return true; }
  }

  /* The Map's tab went away (another tab, Groups): no card, no preview, no hover left behind. */
  suspend() { this.hoverMk = null; this.hideCard(); this.closePreview(); }

  destroy() {
    this.hideCard();
    this.closePreview();
    if (this.keyWin) {
      this.keyWin.removeEventListener('keydown', this.onKeyDown, true);
      this.keyWin.removeEventListener('keyup', this.onKeyUp, true);
      this.keyWin.removeEventListener('blur', this.onBlurWin);
      this.keyWin = null;
    }
  }

  /* The stage's size in px: what the circle may fill. */
  size() {
    const r = this.stage.getBoundingClientRect ? this.stage.getBoundingClientRect() : { width: 0, height: 0 };
    return { w: Math.floor(r.width || this.stage.clientWidth || 0), h: Math.floor(r.height || this.stage.clientHeight || 0) };
  }

  /* Draw `model` (radial-layout's model) for `state` ({ who, sel }). `subjectOf(item)` gives an item's Context
     subject; `areaSubjectOf(key)` a gap's. `marker` the key of the area with the dot. Returns false when the circle
     cannot fit (the panel then shows the list). */
  render({ model, state, subjectOf, areaSubjectOf, marker, size }) {
    const host = this.host;
    this.hideCard();
    this.closePreview();
    this.hoverMk = null;
    this.model = model;
    this.state = Object.assign({ who: 'all', sel: null }, state || {});
    this.drawLegend();
    const sz = size || this.size();
    this.mw = measurer(this.stage);
    const t0 = Date.now();
    const geom = RL.buildRadial(model, sz, this.state, this.mw, { marker, pct: B.pct });
    if (!geom.ok) { this.geom = null; return false; }
    this.geom = geom;
    /* 2.16.0: a crowded circle drew fewer items than the model holds: the legend speaks of what is drawn */
    if (geom.model && geom.model !== model) { this.model = geom.model; this.drawLegend(); }
    this.byId = new Map(geom.marks.map((m) => [m.id, m]));
    this.marker = marker;
    const stage = this.stage;
    stage.empty();
    /* the selection's sector takes the Key Element's own light (at 5 %, in the CSS) */
    try { const ke = host.colourOf ? host.colourOf(S.T.keyElement) : ''; if (ke) stage.style.setProperty('--ifocus-ke', ke); } catch (e) { /* the text colour */ }
    const world = stage.createDiv('ifocus-radial-world');
    world.style.width = geom.W + 'px';
    world.style.height = geom.H + 'px';
    world.style.transform = `scale(${geom.scale})`;
    this.world = world;
    this.drawSvg(world, geom);
    const you = world.createDiv('ifocus-radial-you');
    you.style.left = geom.cx + 'px';
    you.style.top = geom.cy + 'px';
    you.createEl('b', { text: 'You' });
    you.createSpan({ text: shortDate(new Date()) });
    you.setAttr('aria-hidden', 'true');

    const list = world.createDiv('ifocus-radial-marks');
    list.setAttr('role', 'listbox');
    const areas = geom.order.length;
    const shown = geom.marks.filter((m) => !m.dim).length;
    list.setAttr('aria-label', `Attention map, ${shown} ${shown === 1 ? 'item' : 'items'} in ${areas} ${areas === 1 ? 'area' : 'areas'}`);
    this.list = list;
    this.markEls = new Map();
    for (const mk of geom.marks) this.drawMark(list, mk, subjectOf);
    /* an area with no attention: a hidden option, so its name can select the Key Element and Context can offer it */
    this.gapIds = new Map();
    for (const s of geom.order) {
      if (s.kind !== 'gap' || !areaSubjectOf) continue;
      const sub = areaSubjectOf(s.key);
      if (!sub) continue;
      const o = list.createDiv('ifocus-sr ifocus-radial-gapopt');
      host.addItem(o, sub);
      this.gapIds.set(sub.id, s);
    }
    this.drawAreaNames(world, geom);
    this.light(this.state.sel);
    this.ms = Date.now() - t0;
    stage.onmouseleave = () => { this.hoverMk = null; this.hideCard(); };
    return true;
  }

  drawSvg(world, geom) {
    const doc = world.ownerDocument;
    const svg = doc.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'ifocus-radial-svg');
    svg.setAttribute('viewBox', `${-geom.cx} ${-geom.cy} ${geom.W} ${geom.H}`);
    svg.setAttribute('width', String(geom.W));
    svg.setAttribute('height', String(geom.H));
    svg.setAttribute('aria-hidden', 'true');
    world.appendChild(svg);
    this.secEls = new Map();
    for (const s of geom.sectors) {
      const cls = 'ifocus-sec-w' + (s.kind === 'none' ? ' is-none' : s.kind === 'gap' ? ' is-gap' : '');
      this.secEls.set(s.key, svgEl(svg, 'path', { class: cls, d: RL.wedgePath(s.r0, s.r1, s.a0d, s.a1d) }));
    }
    const drifting = geom.marks.some((m) => m.item.drift);
    for (const r of geom.rings) {
      svgEl(svg, 'circle', { class: 'ifocus-ring' + (r.k === 0 ? ' is-today' : '') + (r.k >= 2 && drifting ? ' is-drift' : ''), r: r.outer.toFixed(1) });
    }
    for (const sp of geom.spokes) {
      svgEl(svg, 'line', { class: 'ifocus-spoke' + (sp.none ? ' is-none' : ''),
        x1: (Math.cos(sp.a) * sp.r0).toFixed(1), y1: (Math.sin(sp.a) * sp.r0).toFixed(1), x2: (Math.cos(sp.a) * sp.r1).toFixed(1), y2: (Math.sin(sp.a) * sp.r1).toFixed(1) });
    }
    /* the rings' names along the gap at 12 o'clock */
    for (const b of geom.ringBoxes) {
      const id = `ifocus-rp-${this.uid}-${b.k}`;
      svgEl(svg, 'path', { id, d: RL.arcPath(b.rc - 4, -Math.PI / 2 - RL.SPINE / 2 - 0.3, -Math.PI / 2 + RL.SPINE / 2 + 0.3), fill: 'none' });
      const t = svgEl(svg, 'text', { class: 'ifocus-ringname' });
      const tp = svgEl(t, 'textPath', { href: '#' + id, startOffset: '50%', 'text-anchor': 'middle' });
      tp.textContent = RL.RING_NAMES[b.k];
    }
    svgEl(svg, 'circle', { class: 'ifocus-you', r: RL.YOU_R });
    for (const o of geom.areaNames) {
      if (o.moved) svgEl(svg, 'path', { class: 'ifocus-lead', d: `M${o.ax.toFixed(1)} ${o.ay.toFixed(1)}L${o.ex.toFixed(1)} ${o.cy.toFixed(1)}` });
    }
  }

  drawMark(list, mk, subjectOf) {
    const host = this.host;
    const it = mk.item;
    /* under 10 px an icon cannot be read: the mark is a plain dot in its type's tint */
    const el = list.createDiv('ifocus-mk t-' + mk.tier + (it.who === 'ai' && !it.drift ? ' w-ai' : '') + (mk.dim ? ' is-dim' : '') + (mk.d < 10 ? ' is-dot' : ''));
    el.style.left = (this.geom.cx + mk.x).toFixed(1) + 'px';
    el.style.top = (this.geom.cy + mk.y).toFixed(1) + 'px';
    el.style.setProperty('--d', mk.d + 'px');
    el.style.setProperty('--ic', Math.round(mk.d * 0.56) + 'px');
    /* 2.16.0: the click target is 24 px, never wider than the spacing between two marks, so a click on a mark is that
       mark's even in a dense circle (a later neighbour's target lay over it) */
    const g = this.geom;
    el.style.setProperty('--hit', Math.max(mk.d, Math.min(24, Math.floor(g.pitch * (g.g || 1) * (g.grow || 1)) - 2)) + 'px');
    const badge = host.badge(el, it.type, 20, it.drift ? 'quiet' : mk.tier === 'lit' ? 'lit' : mk.tier === 'quiet' ? 'quiet' : null, it.path, { label: false });
    /* a person's photo, a company's logo (2.14.0); a dot stays a dot */
    if (mk.d >= 10 && !it.drift) putImage(badge, imageOf(host, it.path, it.type), el);
    if (it.who === 'together' && !it.drift) { const a = el.createSpan('ifocus-mk-ai'); setIcon(a, 'sparkle'); a.setAttr('aria-hidden', 'true'); }
    this.markEls.set(mk.id, el);
    if (mk.dim) { el.setAttr('aria-hidden', 'true'); return; }
    const sub = subjectOf(it);
    /* 2.14.0: a click opens the item in the main area; Context follows without opening (before the view's own click,
       which would only select). ⌘-click is the view's: a new tab. A double click opens it once. */
    el.addEventListener('click', (e) => {
      /* a second click on the same mark within 600 ms (a double click) opens nothing more, ⌘ or not */
      const again = this.openedId === mk.id && Date.now() - (this.openedAt || 0) < 600;
      if (modOf(e)) { if (again) e.stopImmediatePropagation(); else { this.openedId = mk.id; this.openedAt = Date.now(); } return; }
      e.stopImmediatePropagation();
      if (again) return;
      this.openedId = mk.id;
      this.openedAt = Date.now();
      this.hideCard();
      this.closePreview();
      this.host.select(sub.id, false, true, 'arrow');
      /* the main area's current tab, as a link does (a pinned tab: a new one, Obsidian's getLeaf(false)) */
      if (typeof this.host.openInMain === 'function') this.host.openInMain(it.path); else this.host.openNote(it.path, true);
    });
    el.addEventListener('dblclick', (e) => { e.stopImmediatePropagation(); });
    el.addEventListener('mouseenter', (e) => this.hoverIn(mk, el, e));
    el.addEventListener('mouseleave', (e) => this.hoverOut(mk, e));
    /* the keyboard's item shows the same card at once (only a visible focus: a click's focus is the mouse's) */
    /* it takes the card over from an item the pointer still rests on, so the card always names what Enter opens */
    el.addEventListener('focus', () => {
      let kb = false;
      try { kb = el.matches(':focus-visible'); } catch (x) { kb = false; }
      if (!kb) return;
      this.hoverMk = null;
      this.closePreview();
      this.showCard(mk, 'key');
    });
    el.addEventListener('blur', () => { if (this.cardFrom === 'key') this.hideCard(); });
    host.addItem(el, sub);
  }

  drawAreaNames(world, geom) {
    this.areaEls = new Map();
    for (const o of geom.areaNames) {
      const s = o.s;
      const b = world.createEl('button', { cls: 'ifocus-sl' + (s.kind === 'none' ? ' is-none' : s.kind === 'gap' ? ' is-gap' : '') });
      b.style.left = (geom.cx + o.x).toFixed(1) + 'px';
      b.style.top = (geom.cy + o.y).toFixed(1) + 'px';
      b.setAttr('tabindex', '-1');
      if (s.marker) { const d = b.createSpan('ifocus-marker-dot ifocus-sl-dot'); d.setAttr('aria-hidden', 'true'); }
      if (s.kind === 'none') { const n = b.createSpan('ik-badge ik-badge--20 is-neutral ifocus-sl-none'); setIcon(n, 'unlink'); n.setAttr('aria-hidden', 'true'); }
      else this.host.badge(b, S.T.keyElement, 20, s.kind === 'gap' ? 'quiet' : null, s.key, { label: false });
      b.createSpan({ cls: 'ifocus-sl-name', text: o.nm });
      if (o.pc) b.createSpan({ cls: 'ifocus-sl-pc', text: o.pc });
      /* 2.16.0: what a crowded circle folded into this area ("+ 42 quiet") */
      if (o.fold) b.createSpan({ cls: 'ifocus-sl-pc ifocus-sl-fold', text: o.fold });
      const foldWords = o.fold ? `, ${RL.foldedWords(s.folded)}` : '';
      b.setAttr('aria-label', `${s.name}, ${o.share === 'none' ? 'no attention' : o.share}${foldWords}`);
      /* a cut name, or a compact one without its share: the whole of it on hover */
      if (o.cut || o.pc !== o.share || o.fold) b.setAttr('title', `${s.name} · ${o.share === 'none' ? 'no attention' : o.share}${o.fold ? ' · ' + RL.foldedWords(s.folded) : ''}`);
      b.addEventListener('click', () => this.selectArea(s.key));
      this.areaEls.set(s.key, b);
    }
  }

  /* An area name's click: its most attended item; on an area with none, the Key Element itself. */
  selectArea(key) {
    for (const [id, s] of this.gapIds) if (s.key === key) { this.host.select(id, true, false, 'click'); return; }
    const m = RL.topMark(this.geom.marks, key);
    if (m) this.host.select('map:' + m.path, true, false, 'click');
  }

  /* Light the selection's sector and its area name. Cheap: no layout. (No item names on the circle since 2.14.0.) */
  light(selId) {
    const geom = this.geom;
    if (!geom) return;
    const sel = selId && this.byId.has(selId) ? selId : null;
    const sector = sel ? this.byId.get(sel).item.sector : (this.selGap ? this.selGap : null);
    for (const [k, el] of this.secEls) el.classList.toggle('is-on', k === sector && k !== '');
    for (const [k, el] of this.areaEls) el.toggleClass('is-on', k === sector);
  }

  /* The view selected an item (a click, a key, a redraw). */
  onSelected(it) {
    const id = it ? it.id : null;
    const pathId = id && id.startsWith('map:') ? id.slice(4) : null;
    this.selGap = id && this.gapIds.has(id) ? this.gapIds.get(id).key : null;
    this.state.sel = pathId && this.byId.has(pathId) ? pathId : null;
    this.light(this.state.sel);
  }

  /* The point the arrows start from: the selected mark, or the middle of a selected gap's sector. */
  fromPoint(selId) {
    const id = selId && selId.startsWith('map:') ? selId.slice(4) : null;
    if (id && this.byId.has(id)) return this.byId.get(id);
    const g = selId ? this.gapIds.get(selId) : null;
    if (g) { const r = this.geom.rings[1].inner; return { x: Math.cos(g.mid) * r, y: Math.sin(g.mid) * r }; }
    return null;
  }

  /* An arrow, Home or End: the id to select, or null to stay. */
  moveKey(key, selId) {
    if (!this.geom) return null;
    if (key === 'Home') { const m = RL.topMark(this.geom.marks); return m ? 'map:' + m.path : null; }
    if (key === 'End') return null;
    const from = this.fromPoint(selId);
    if (!from) { const m = RL.topMark(this.geom.marks); return m ? 'map:' + m.path : null; }
    const n = RL.nearestIn(this.geom.marks, from, key);
    return n ? 'map:' + n.path : null;
  }

  /* ⌘↓ / ⌘↑: the next or previous area's most attended item. */
  areaKey(dir, selId) {
    if (!this.geom) return null;
    const id = selId && selId.startsWith('map:') ? selId.slice(4) : null;
    const from = id && this.byId.has(id) ? this.byId.get(id) : (this.gapIds.get(selId) || {}).key;
    const m = RL.nextArea(this.geom, from === undefined ? null : from, dir);
    return m ? 'map:' + m.path : null;
  }

  /* "Dayton branch, Project, Company, today. 3 of 9 in Company." */
  liveText(it) {
    const id = it && it.id && it.id.startsWith('map:') ? it.id.slice(4) : null;
    const mk = id ? this.byId.get(id) : null;
    if (!mk) return null;
    const same = this.geom.marks.filter((m) => !m.dim && m.item.sector === mk.item.sector).sort((a, b) => RL.byAttention(a.item, b.item));
    const area = (this.geom.order.find((s) => s.key === mk.item.sector) || {}).name || 'Not connected';
    return `${it.subject.label || it.subject.title}. ${same.indexOf(mk) + 1} of ${same.length} in ${area}.`;
  }

  /* ---- the hover card ---- */

  hoverIn(mk, el, e) {
    this.hideCard();
    this.closePreview();
    this.hoverMk = mk;
    if (modOf(e)) { this.previewFrom = 'mouse'; this.preview(mk, e); return; }
    const win = el.ownerDocument.defaultView || window;
    this.hoverWin = win;
    this.hoverTimer = win.setTimeout(() => { this.hoverTimer = null; if (this.hoverMk === mk && !this.previewing) this.showCard(mk, 'mouse'); }, HOVER_MS);
  }

  /* Leaving the item closes its card and its preview; into the preview itself, the preview stays (Obsidian's own). */
  hoverOut(mk, e) {
    if (this.hoverMk === mk) this.hoverMk = null;
    this.hideCard();
    const pop = this.host.hoverPopover;
    const into = e && e.relatedTarget && pop && pop.hoverEl && pop.hoverEl.contains(e.relatedTarget);
    if (!into) this.closePreview();
  }

  /* ⌘ on an item: Obsidian's own page preview, in the card's place; the card goes first, so the two never overlap. */
  preview(mk, e) {
    this.hideCard();
    const el = this.markEls && this.markEls.get(mk.id);
    const ws = this.host.app && this.host.app.workspace;
    if (!el || !ws || typeof ws.trigger !== 'function') return;
    this.previewing = true;
    el.addClass('is-hover');
    this.previewId = mk.id;
    ws.trigger('hover-link', { event: e, source: 'icor-focus', hoverParent: this.host, targetEl: el, linktext: mk.path, sourcePath: '' });
  }

  closePreview() {
    if (!this.previewing) return false;
    this.previewing = false;
    const pop = this.host.hoverPopover;
    if (pop) { try { if (typeof pop.hide === 'function') pop.hide(); else pop.unload(); } catch (e) { /* gone already */ } }
    if (this.previewId && this.markEls) { const el = this.markEls.get(this.previewId); if (el && this.hoverId !== this.previewId) el.removeClass('is-hover'); }
    this.previewId = null;
    return true;
  }

  /* The card: the item's picture or icon, its name, its type, day and who, its place, and how to open it ("Click to
     open" under a mouse, "Enter to open" for the keyboard's item). Nothing in it points at the sidebar. */
  showCard(mk, from) {
    const geom = this.geom;
    /* a preview Obsidian closed itself (the pointer left it) no longer holds the card back */
    if (this.previewing && !(this.host.hoverPopover && this.host.hoverPopover.hoverEl && this.host.hoverPopover.hoverEl.isConnected)) { this.previewing = false; this.previewId = null; }
    if (!geom || !this.world || this.previewing) return;
    this.hideCard();
    const it = mk.item;
    const card = this.stage.createDiv('ifocus-mk-card');
    card.setAttr('role', 'tooltip');
    card.setAttr('aria-hidden', 'true');
    const top = card.createDiv('ifocus-mk-card-top');
    const b = this.host.badge(top, it.type, 20, null, it.path, { label: false });
    if (!it.drift) putImage(b, imageOf(this.host, it.path, it.type));
    const tx = top.createDiv('ifocus-mk-card-tx');
    tx.createSpan({ cls: 'ifocus-mk-card-name', text: it.name });
    const line = tx.createSpan('ifocus-mk-card-sub');
    line.createSpan({ text: `${S.labelOf(this.host.plugin.schema || null, it.type)} · ${it.drift ? dayWords(it.day) : `${B.dayWord(it.day)} · `}` });
    if (!it.drift) {
      if (it.who === 'together') { const a = line.createSpan('ifocus-mk-card-ai'); setIcon(a, 'sparkle'); a.setAttr('aria-hidden', 'true'); }
      line.createSpan({ text: B.whoWords(it.who) });
    }
    if (it.where) tx.createSpan({ cls: 'ifocus-mk-card-sub', text: it.where });
    card.createDiv({ cls: 'ifocus-mk-card-foot', text: from === 'key' ? 'Enter to open' : 'Click to open' });
    /* beside the mark, on the side that covers no area name, kept inside the pane */
    const k = geom.scale;
    const areaBoxes = geom.areaNames.map((o) => ({ x: (geom.cx + o.x) * k, y: (geom.cy + o.y) * k, w: o.w * k, h: 20 * k }));
    const mx = (geom.cx + mk.x) * k, my = (geom.cy + mk.y) * k, rad = mk.rad * k;
    const PW = geom.W * k, PH = geom.H * k;
    const tries = [[mx + rad + 12, my - 20], [mx - rad - 12 - CARD_W, my - 20], [mx - CARD_W / 2, my + rad + 10], [mx - CARD_W / 2, my - rad - 10 - CARD_H]]
      .map(([x, y]) => [Math.max(8, Math.min(x, PW - CARD_W - 8)), Math.max(8, Math.min(y, PH - CARD_H - 8))]);
    const clear = ([x, y]) => !areaBoxes.some((a) => x < a.x + a.w && a.x < x + CARD_W && y < a.y + a.h && a.y < y + CARD_H);
    const [x, y] = tries.find(clear) || tries[0];
    card.style.left = x + 'px';
    card.style.top = y + 'px';
    this.card = card;
    this.cardFrom = from || 'mouse';
    const el = this.markEls.get(mk.id);
    if (el) el.addClass('is-hover');
    this.hoverId = mk.id;
  }

  /* Esc and leaving the mark close it. True when there was one. */
  hideCard() {
    if (this.hoverTimer && this.hoverWin) this.hoverWin.clearTimeout(this.hoverTimer);
    this.hoverTimer = null;
    const had = !!this.card;
    if (this.card) { this.card.remove(); this.card = null; }
    if (this.hoverId && this.markEls && this.hoverId !== this.previewId) { const el = this.markEls.get(this.hoverId); if (el) el.removeClass('is-hover'); }
    this.hoverId = null;
    this.cardFrom = null;
    return had;
  }

  /* One quiet line under the circle: sizes, the who marks, and the hollow ring (when something drifts). */
  drawLegend() {
    const lg = this.legend;
    lg.empty();
    lg.setAttr('aria-hidden', 'true');
    const sz = lg.createSpan('ifocus-lg-item');
    const dots = sz.createSpan('ifocus-lg-sizes');
    for (const d of [8, 11, 14]) { const i = dots.createSpan('ifocus-lg-size'); i.style.width = d + 'px'; i.style.height = d + 'px'; }
    sz.createSpan({ text: 'Bigger: more of your attention' });
    const marks = this.model.items.map((item) => ({ item }));
    if (marks.some((m) => m.item.who === 'together' && !m.item.drift)) { const a = lg.createSpan('ifocus-lg-item'); const s = a.createSpan('ifocus-lg-ai'); setIcon(s, 'sparkle'); a.createSpan({ text: 'With AI' }); }
    if (marks.some((m) => m.item.who === 'ai' && !m.item.drift)) { const a = lg.createSpan('ifocus-lg-item'); a.createSpan('ifocus-lg-dash'); a.createSpan({ text: 'AI only' }); }
    if (marks.some((m) => m.item.drift)) { const a = lg.createSpan('ifocus-lg-item'); a.createSpan('ifocus-lg-drift'); a.createSpan({ text: this.model.span ? `Not touched ${this.model.span.when}` : this.model.range === 0 ? 'Not touched today' : `Not touched in ${this.model.range} days` }); }
  }
}

/* "Sat 5 Dec", under "You". Pure. */
function shortDate(d) {
  return `${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()]} ${d.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]}`;
}

/* A drifting item's day: "not touched in 16 days", or "not touched lately". Pure. */
function dayWords(day) { return day == null ? 'not touched lately' : `not touched in ${day} ${day === 1 ? 'day' : 'days'}`; }

module.exports = { RadialMap, shortDate, dayWords, measurer, imageTarget, imageOf };
};

/* ===== src/schema.js ===== */
__focusModules["schema"] = function (module, exports, require) {
/* THE VAULT'S SCHEMA AND LAYOUT, AS FOCUS READS THEM (2.1.0).
 *
 * A note's kind is its `type` property; the kind's name, colour, icon, the
 * fields that link it to a Key Element, a goal or a project, and the values
 * its status may take come from the vault's schema. READING the vault's
 * structure is the ICOR kit's (`IcorKit`, at the top of main.js, the copy
 * every ICOR for Life plugin carries): the schema file and its changes, a
 * type's folder and colour, a folder's stage, the daily notes folder and the
 * names the four renamed folders had. This file only works out what Focus
 * needs from the schema the kit hands it; it names no schema path and no
 * folder of the kit's. Only how a kind is DRAWN on the map lives here as
 * Focus's own (SHAPES), and the ids of the suite's core types (a task is a
 * `planner-item`), which are the schema's own names, not folders.
 *
 * Pure, so the gates can test it. */


/* global IcorKit: the ICOR kit, defined at the top of main.js (scripts/build.mjs keeps it there) */
const Kit = IcorKit;

/* the colour of a note without a type, or of a vault without a schema */
const NEUTRAL = '#8e897d';
/* the kind of a note with no `type` */
const UNTYPED = '';

/* The suite's core types, by the id the schema gives them. */
const T = {
  keyElement: 'key-element',
  goal: 'goal',
  project: 'project',
  habit: 'habit',
  task: 'planner-item',
  journal: 'journal',
  source: 'source',
  highlight: 'pdf-highlight',
  handwriting: 'handwriting',
  conversation: 'conversation',
  log: 'log',
  bot: 'bot',
  scratchpad: 'scratchpad',
  person: 'person',
  company: 'company',
};

/* How a kind is drawn: diamond = a key, square = a thing being built,
 * triangle = a subject pointing somewhere, hexagon = a repeating cell,
 * star = a goal, ring = a person around you, a square ring = a company,
 * a small check = a task; every other kind a plain dot. A kind of one of
 * these (`extends`) is drawn like it. */
const SHAPES = {
  'key-element': 'diamond', project: 'square', topic: 'triangle', habit: 'hex', goal: 'star', person: 'ring', company: 'sqring',
};

/* The `type` a note's properties give it, or UNTYPED. */
function typeOfNote(frontmatter) {
  const v = frontmatter && frontmatter.type;
  return typeof v === 'string' && v.trim() ? v.trim() : UNTYPED;
}

/* A type and the types it is a kind of: "restaurant" -> restaurant, company. */
function lineageOf(schema, type) {
  const types = (schema && schema.types) || {};
  const out = [];
  for (let t = type, i = 0; t && i < 10 && !out.includes(t); t = types[t] && types[t].extends, i++) out.push(t);
  return out;
}

/* Whether `type` is `base` or a kind of it. */
function isKindOf(schema, type, base) {
  return !!type && lineageOf(schema, type).includes(base);
}

function shapeOf(schema, type) {
  for (const t of lineageOf(schema, type)) if (SHAPES[t]) return SHAPES[t];
  return 'dot';
}

/* A kind's name, as the schema gives it. */
function labelOf(schema, type) {
  if (!type) return 'Other notes';
  const spec = schema && schema.types && schema.types[type];
  if (spec && typeof spec.label === 'string' && spec.label.trim()) return fixAcronyms(spec.label.trim());
  return fixAcronyms(type.charAt(0).toUpperCase() + type.slice(1).replace(/-/g, ' '));
}

/* A label made from an id keeps its short words in capitals: "Pdf highlight" -> "PDF highlight" (R3-11c). */
const ACRONYMS = { pdf: 'PDF', ai: 'AI', icor: 'ICOR', url: 'URL', sqlite: 'SQLite' };
function fixAcronyms(label) {
  return String(label).replace(/\b[A-Za-z]+\b/g, (w) => ACRONYMS[w.toLowerCase()] || w);
}

/* A kind's Lucide icon, as the schema gives it, or null. */
function iconOf(schema, type) {
  for (const t of lineageOf(schema, type)) {
    const spec = schema && schema.types && schema.types[t];
    if (spec && typeof spec.icon === 'string' && spec.icon.trim()) return spec.icon.trim();
  }
  return null;
}

/* The icon a row shows, never a bare dot (2.2.3, review round 2 N5): the
 * schema's icon for the kind; a kind the schema gives no icon its own
 * (a PDF highlight: the highlighter); an untyped daily note (its name a
 * date) the daily note's icon, in the daily note's colour; any other note
 * the file icon. Returns { icon, colourType }: colourType is the kind whose
 * colour the icon wears (null: grey). Pure. */
const FALLBACK_ICONS = { 'pdf-highlight': 'highlighter', 'planner-week': 'calendar-range', 'habit-log': 'repeat', 'planner-item': 'square-check', 'planner-routine': 'list-checks' };
const DAILY_NAME_RE = /^\d{4}-\d{2}-\d{2}$/;
function rowIconOf(schema, type, path) {
  if (type) {
    const own = iconOf(schema, type);
    if (own) return { icon: own, colourType: type };
    for (const t of lineageOf(schema, type)) if (FALLBACK_ICONS[t]) return { icon: FALLBACK_ICONS[t], colourType: type };
    return { icon: 'file', colourType: type };
  }
  const base = String(path || '').replace(/\.md$/, '').split('/').pop();
  if (DAILY_NAME_RE.test(base)) return { icon: iconOf(schema, T.scratchpad) || 'calendar-days', colourType: T.scratchpad };
  return { icon: 'file', colourType: null };
}

/* My Life's kinds (the schema's `my_life`) and contacts (people, companies
 * and their kinds): the map's "My Life + contacts". */
function isEntity(schema, type) {
  if (!type) return false;
  const lineage = lineageOf(schema, type);
  const myLife = (schema && Array.isArray(schema.my_life)) ? schema.my_life : [];
  return lineage.some((t) => myLife.includes(t) || t === T.person || t === T.company);
}

/* A kind's colour: { key, hex }. The kit's: its own `color` (a palette key,
 * or a hex of the person's own), else a kind of a type its parent's, else the
 * stage of the folder it lives in; NEUTRAL without any, and in a vault
 * without a schema (plain names, neutral colours, as before). */
function classColour(schema, type) {
  const c = schema && type ? Kit.typeColorIn(schema, type) : null;
  return c ? { key: c.key, hex: c.hex } : { key: null, hex: NEUTRAL };
}

/* The colour a kind is drawn in: on ink the palette's own colour, on paper
 * the theme's darker text shade for that key (--ik-place-<key>, INKLINE's)
 * when the theme has one. `cssVar(name)` reads the theme. */
function shownColour(c, dark, cssVar) {
  if (!dark && c.key) {
    const paper = cssVar('--ik-place-' + c.key);
    if (paper) return paper;
  }
  return c.hex;
}

/* A stage's name, as the schema gives it ("control" -> Control). */
function stageLabelOf(schema, key) {
  const st = key && schema && schema.stages && schema.stages[key];
  if (st && typeof st.label === 'string' && st.label.trim()) return st.label.trim();
  return key ? key.charAt(0).toUpperCase() + key.slice(1) : null;
}

/* The order of the legend and the type chips: My Life's kinds as the schema
 * lists them, then contacts, then the rest by name, notes without a type last. */
function legendOrder(schema, types) {
  const myLife = (schema && Array.isArray(schema.my_life)) ? schema.my_life : [];
  const rank = (t) => {
    if (!t) return [3, ''];
    const i = myLife.indexOf(lineageOf(schema, t).find((x) => myLife.includes(x)));
    if (i >= 0) return [0, String(i).padStart(3, '0')];
    if (isEntity(schema, t)) return [1, labelOf(schema, t)];
    return [2, labelOf(schema, t)];
  };
  return [...types].sort((a, b) => {
    const [ra, sa] = rank(a), [rb, sb] = rank(b);
    return ra - rb || sa.localeCompare(sb);
  });
}

/* The fields of `type` (and the types it is a kind of) that link to a note
 * of kind `target`, from the schema's `links`: project -> goal: ['goal'];
 * journal -> key-element: ['key_element']. */
function linkFieldsTo(schema, type, target) {
  const out = [];
  const types = (schema && schema.types) || {};
  for (const t of lineageOf(schema, type)) {
    const links = (types[t] && types[t].links) || {};
    for (const [field, spec] of Object.entries(links)) {
      if (spec && typeof spec.to === 'string' && isKindOf(schema, spec.to, target) && !out.includes(field)) out.push(field);
    }
  }
  return out;
}

/* The field a task names the note it is for with. Tasks belong to the
 * Planner, whose `linked_note` has no target type in the schema: it may
 * point at a project, a person or a daily note. */
const TASK_LINK_FIELD = 'linked_note';

/* A project's status, as stored; the schema's values plus `draft` (the
 * suite contract of 2 Dec 2026). A project without one counts as active. */
const PROJECT_STATUS = { draft: 'draft', active: 'active', paused: 'paused', done: 'done', dropped: 'dropped' };
const PROJECT_STATUS_LABEL = { draft: 'Draft', active: 'Started', paused: 'Paused', done: 'Finished', dropped: 'Dropped' };

function projectStatusOf(frontmatter) {
  const v = frontmatter && frontmatter.status;
  const s = typeof v === 'string' ? v.trim().toLowerCase() : '';
  return s || PROJECT_STATUS.active;
}

/* A task's state from its properties: done, and the day it is planned or due. */
function taskStateOf(frontmatter, today) {
  const fm = frontmatter || {};
  const status = String(fm.status || '').toLowerCase();
  const done = fm.done_local === true || status === 'done' || status === 'completed' || status === 'closed';
  const day = (v) => {
    const m = /^(\d{4}-\d{2}-\d{2})/.exec(typeof v === 'string' ? v.trim() : '');
    return m ? m[1] : null;
  };
  const planned = day(fm.planned_day);
  const due = day(fm.due);
  const overdue = !done && !!today && ((planned && planned < today) || (due && due < today));
  return { done, plannedDay: planned, due, overdue: !!overdue, title: typeof fm.title === 'string' ? fm.title : null };
}

/* A journal entry is pinned when its `pinned` property says so. */
function isPinned(frontmatter) {
  const v = frontmatter && frontmatter.pinned;
  return v === true || v === 'true' || v === 'yes';
}

/* ------------------------------------------------------- the vault layout */

/* THE AI'S AND THE SYSTEM'S OWN FILES ARE NOT THE MEMBER'S ATTENTION
 * (release qualification R2-11). The AI's working folder (09 AI: skills,
 * bots, routines, memory, the log), the system folder (_System: schema,
 * templates, tools) and the instruction pages at the top (AGENTS, LICENSE)
 * stay off the map and the list unless the member turns on "Show the AI's
 * and the system's files". AboutMe is the member's own page and stays. */
/* The system folder (where the schema lives) and the AI's folder, from the
 * schema's own types (the log, the bots, the conversations) and the names that
 * folder had, plus the AI Team folder of a 2.x vault (Focus's own old name). */
const LEGACY_SYSTEM_FOLDERS = ['06 AI Team' /* a 2.x vault */];
const SYSTEM_ROOT_PAGES = ['agents.md', 'claude.md', 'gemini.md', 'license.md'];

/* Kinds that are the system's own bookkeeping, never something the member
 * paid attention to: ICOR Planner's week notes (2.2.2, R3-20). They stay off
 * the map, the list and the Kind control unless "Show the AI's and the
 * system's files" is on; their links still count for what they link to. */
const SYSTEM_TYPES = ['planner-week'];
function isSystemType(schema, type) {
  return !!type && SYSTEM_TYPES.some((t) => isKindOf(schema, type, t));
}
let builtIn = null;

/* The AI's folder (the log's, the bots' and the conversations' top folder in
 * the schema) under every name it had. */
function aiFoldersOf(schema) {
  const s = schema || builtIn || (builtIn = Kit.defaultSchema());
  const out = new Set();
  for (const t of [T.log, T.bot, T.conversation]) {
    const f = Kit.folderIn(s, t);
    if (f) for (const v of Kit.folderVariants(f.split('/')[0])) out.add(v);
  }
  return [...out];
}

/* 2.16.0 (ICOR-83: 1.3 s of every 8 s of typing at 20,000 notes went here, once per file per call): the folders are
   worked out once per schema object. The kit hands out a new schema object whenever the schema file changes, so a
   WeakMap keyed by it never holds an old answer; a vault without a schema (null) has its own slot. Callers get a copy. */
const systemFoldersMemo = new WeakMap();
let systemFoldersNoSchema = null;
function systemFolderSet(schema) {
  if (schema && typeof schema === 'object') {
    let hit = systemFoldersMemo.get(schema);
    if (!hit) { hit = new Set([Kit.SCHEMA_PATH.split('/')[0], ...aiFoldersOf(schema), ...LEGACY_SYSTEM_FOLDERS]); systemFoldersMemo.set(schema, hit); }
    return hit;
  }
  if (!systemFoldersNoSchema) systemFoldersNoSchema = new Set([Kit.SCHEMA_PATH.split('/')[0], ...aiFoldersOf(null), ...LEGACY_SYSTEM_FOLDERS]);
  return systemFoldersNoSchema;
}

function systemFoldersOf(schema) {
  return [...systemFolderSet(schema)];
}

/* The top-level folder a vault path sits in, or null for a note at the root. */
function topFolderOf(path) {
  const i = String(path).indexOf('/');
  return i > 0 ? path.slice(0, i) : null;
}

/* The AI's or the system's own file: in their folders (the vault's schema
 * names them; without one, the kit's), an instruction page at the top, or a
 * skill copied anywhere else. */
function isSystemPath(path, schema) {
  const top = topFolderOf(path);
  if (!top) return SYSTEM_ROOT_PAGES.includes(String(path).toLowerCase());
  if (systemFolderSet(schema).has(top)) return true;
  return /(^|\/)SKILL\.md$/i.test(path);   // a skill copied anywhere else
}

/* A saved "Excluded folders" that still equals an old default keeps working
 * (05 Assets in 2.x, 04 Assets in early 3.0, 10 Files now). */
const OLD_DEFAULT_EXCLUDES = ['05 Assets', '04 Assets'];
const FILES_FOLDER = '10 Files';
function adoptExcludeFolders(saved, hasFolder) {
  const same = Array.isArray(saved) && saved.length === 1 && OLD_DEFAULT_EXCLUDES.includes(saved[0]);
  if (!same) return saved;
  if (hasFolder(saved[0])) return saved;
  if (hasFolder(FILES_FOLDER)) return [FILES_FOLDER];
  return saved;
}

/* The Inbox: the Input stage's folders that are no type's own folder and not
 * where daily notes live (the kit says where they are). Without a schema, a
 * top-level folder whose name says Inbox. */
function inboxFoldersOf(schema, dailyFolder, topFolders) {
  const input = schema && schema.stages && schema.stages.input && Array.isArray(schema.stages.input.folders)
    ? schema.stages.input.folders : null;
  if (input) {
    const owned = new Set(Object.values((schema && schema.types) || {}).map((t) => t && t.folder).filter(Boolean));
    return input.filter((f) => !owned.has(f) && f !== dailyFolder);
  }
  return (topFolders || []).filter((f) => /\binbox\b/i.test(f));
}

module.exports = {
  NEUTRAL, UNTYPED, T, SHAPES, TASK_LINK_FIELD, PROJECT_STATUS, PROJECT_STATUS_LABEL,
  typeOfNote, lineageOf, isKindOf, shapeOf, labelOf, fixAcronyms, iconOf, rowIconOf, FALLBACK_ICONS, isEntity, classColour, stageLabelOf,
  shownColour, legendOrder, linkFieldsTo, projectStatusOf, taskStateOf, isPinned,
  LEGACY_SYSTEM_FOLDERS, SYSTEM_ROOT_PAGES, SYSTEM_TYPES, isSystemType, aiFoldersOf, systemFoldersOf, topFolderOf, isSystemPath, adoptExcludeFolders, OLD_DEFAULT_EXCLUDES,
  FILES_FOLDER, inboxFoldersOf,
};
};

/* ===== src/settings.js ===== */
__focusModules["settings"] = function (module, exports, require) {
/* FOCUS'S SETTINGS TAB (2.3.0), on the ICOR kit's settings page (kit 1.1.1),
 * the INKLINER way: a header (who this is), "Start here" with the one choice
 * that changes what the member sees (how far back), "What appears", and a
 * folded Advanced last: how attention is counted, then one "Reset" group whose
 * buttons ask in place. Every word a member reads is in COPY, so a gate holds
 * it to the rules: a subline of one line (at most 70 characters), an "i" of at
 * most 240, a lede of at most 60, and no jargon outside Advanced.
 *
 * Every setting keeps its key and its stored value (filters.range and
 * windowDays, excludeFolders, showLinks, includeSystemFiles, includeReadmes,
 * countFileEdits, cards, views): moving a row only changes where it shows.
 * Drawing goes through the kit and Obsidian's Setting, never through
 * `document` or `window`.
 *
 * OBSIDIAN'S SETTINGS SEARCH (2.3.2, ICOR kit 1.1.4). Obsidian 1.13 and newer
 * index a tab only from getSettingDefinitions() and draw it from there
 * (display() is not called then). The tab returns the kit's searchableSettings:
 * the page as one definition, then every row of the page (searchRows) under the
 * same name and subline, with Obsidian's control where it has one. Both the
 * page and a search result change a setting through setValue. */


/* global IcorKit: the ICOR kit, at the top of main.js */
const { PluginSettingTab, Setting, setIcon, setTooltip, FuzzySuggestModal, Menu, Platform, Scope, ItemView, Modal } = require('obsidian');
const V = require('./views');

const PLUGIN_ID = 'icor-for-life-focus';

/* Every word of the page. `adv` marks a row inside Advanced. */
const COPY = {
  head: { title: 'Focus', lede: 'See where your attention goes.' },
  start: { name: 'Start here' },
  range: {
    name: 'How far back',
    sub: 'Today, or today and the days before it.',
    info: 'The range menu on the map and the list changes the same setting.',
  },
  /* 2.9.0 (ICOR-71): the kit's one shared value for every ICOR plugin, drawn here too (IcorKit.contextSettingRow) */
  context: {
    name: 'Open the sidebar when I select something',
    sub: 'A click shows the item in Context, opening the sidebar if folded.',
    info: 'One setting for every ICOR plugin. Off, a selection shows in Context only while it is open; arrow keys never open it.',
  },
  appears: { name: 'What appears' },
  exclude: { name: 'Excluded folders', sub: 'Notes in these folders never show on the map or in the list.', stack: true },
  links: {
    name: 'Draw link lines',
    sub: 'Faint lines on the map between items that link.',
    info: 'A line joins two items that link to each other, and a task to its project.',
  },
  advanced: { sub: 'How attention is counted, and resets' },
  counted: { name: 'How attention is counted' },
  system: {
    name: 'Show the AI\'s files',
    sub: 'The AI\'s folder, the system folder and Planner\'s week notes.',
    info: 'Off, they stay out: the AI writes them, so they are not where your attention went. What the AI changed in your own notes always shows, marked "With AI" or "AI".',
    adv: true,
  },
  readme: { name: 'Include read-me pages', sub: 'Pages named README count like any other note.', adv: true },
  edits: {
    name: 'Count file edits',
    sub: 'Editing a note counts towards its score.',
    info: 'Twenty or more notes written within one minute (an install, an unzip) never count: they are dated by when they were made. Off, only mentions, backlinks, your opens and the AI\'s logged work count.',
    adv: true,
  },
  reset: { name: 'Reset' },
  hidden: { name: 'Hidden cards', sub: 'Bring back the cards you hid on Today.', button: 'Show all', ask: 'Show them all?', confirm: 'Show all', adv: true },
  order: { name: 'Card order', sub: 'The first order, the four that matter most open.', button: 'Reset', ask: 'Reset the order?', confirm: 'Reset', adv: true },
  views: {
    name: 'Saved views',
    sub: 'Replaces your saved views with the two Focus starts with.',
    info: 'They are "This week, my projects" and "Work with AI". A view you saved yourself is gone after this.',
    button: 'Reset', ask: 'Replace them?', confirm: 'Replace', adv: true,
  },
};

const LINKS = [
  { label: 'How it works', href: 'https://myicor.com/obsidian' },
  { label: 'What\'s new', href: 'https://github.com/myICOR/icor-for-life-focus/releases' },
];

/* Obsidian's classes, once (the kit imports nothing). A gate may hand the kit its own after loading. */
/* Scope too (2.6.0): the daily page's side pushes its keys as an Obsidian Scope while focus is in it; ItemView (2.9.0):
   Focus hosts the Context tab when ICOR Objects does not */
IcorKit.useObsidian({ Setting, Modal, setIcon, setTooltip, FuzzySuggestModal, Menu, Platform, Scope, ItemView });

/* A row's options for the kit: COPY without its own fields. */
const rowOf = (c) => ({ name: c.name, sub: c.sub, info: c.info, stack: c.stack });

/* How far back, as the page's choice and a search result's dropdown offer it. */
const rangeOptions = () => V.RANGES.map((r) => [String(r), V.RANGE_LABEL[r]]);

/* Every row the page shows, as Obsidian 1.13+'s settings search lists it: the
 * same name and subline, with the control Obsidian draws in a result where the
 * setting has a plain one (the folders are chips, the resets ask in place: both
 * stay on the page). */
function searchRows() {
  const row = (c, control, aliases) => Object.assign({ name: c.name, sub: c.sub }, aliases ? { aliases } : {}, control ? { control } : {});
  return [
    row(COPY.range, { type: 'dropdown', key: 'range', options: Object.fromEntries(rangeOptions()) }, ['range', 'days', 'today']),
    row(COPY.context, { type: 'toggle', key: 'contextAutoOpen' }, ['sidebar', 'context', 'details']),
    row(COPY.exclude, null, ['exclude', 'folders', 'hide']),
    row(COPY.system, { type: 'toggle', key: 'includeSystemFiles' }, ['AI', 'system']),
    row(COPY.readme, { type: 'toggle', key: 'includeReadmes' }, ['README']),
    row(COPY.edits, { type: 'toggle', key: 'countFileEdits' }, ['edits', 'score']),
    row(COPY.views, null, ['reset', 'views']),
  ];
}

class IcorFocusSettingTab extends PluginSettingTab {
  constructor(app, plugin) { super(app, plugin); this.plugin = plugin; }

  /* Obsidian 1.13 and newer: the page, and every setting beside it for the settings search. */
  getSettingDefinitions() {
    return IcorKit.searchableSettings(this, { name: COPY.head.title, draw: (el) => this.drawPage(el), rows: searchRows() });
  }

  getControlValue(key) {
    const s = this.plugin.settings;
    if (key === 'range') return String(s.filters.range);
    if (key === 'showLinks' || key === 'countFileEdits') return s[key] !== false;
    if (key === 'includeSystemFiles' || key === 'includeReadmes') return s[key] === true;
    if (key === 'contextAutoOpen') return IcorKit.contextAutoOpen(this.app);
    return undefined;
  }

  async setControlValue(key, value) {
    await this.setValue(key, value);
  }

  /* One setting changed, from the page or a search result: kept under the key it always had, saved, the views redrawn. */
  async setValue(key, v) {
    const p = this.plugin;
    const s = p.settings;
    if (key === 'contextAutoOpen') { IcorKit.setContextAutoOpen(this.app, v === true); return; }
    if (key === 'range') {
      /* a new range leaves a span of days another plugin opened the Map on (2.14.5), as the range control does */
      p.span = null;
      s.filters = V.normaliseFilters(Object.assign({}, s.filters, { range: Number(v) }));
      s.windowDays = s.filters.range;
    } else if (key === 'showLinks' || key === 'includeSystemFiles' || key === 'includeReadmes' || key === 'countFileEdits') {
      s[key] = v === true;
    } else return;
    await p.saveSettings();
    p.refreshViews(true);
  }

  /* Obsidian before 1.13: the page alone. */
  display() {
    this.containerEl.empty();
    this.drawPage(this.containerEl);
  }

  /* The page, into the tab (never emptying it: on Obsidian 1.13+ its own rows for the search are there too). */
  drawPage(containerEl) {
    const p = this.plugin;
    const s = p.settings;
    const save = async (refresh) => { await p.saveSettings(); if (refresh) p.refreshViews(true); };
    const page = IcorKit.settingsPage(containerEl, PLUGIN_ID);

    IcorKit.header(page, { ...COPY.head, icon: 'focus', place: 'var(--ik-place-control, var(--color-green))', version: p.manifest.version, links: LINKS });

    /* Start here: the one choice that changes what the member sees */
    const start = IcorKit.group(page, COPY.start);
    IcorKit.select(IcorKit.setRow(start.body, rowOf(COPY.range)), {
      label: COPY.range.name,
      options: rangeOptions(),
      value: String(s.filters.range),
      onChange: (v) => this.setValue('range', v),
    });
    /* the shared "Open the sidebar when I select something" (one value for every ICOR plugin, on by default) */
    IcorKit.contextSettingRow(start.body, this.app, (c, o) => IcorKit.toggleRow(c, { ...rowOf(COPY.context), value: o.value, onChange: o.onChange }));

    /* What appears on the map and in the list */
    const appears = IcorKit.group(page, COPY.appears);
    IcorKit.folderChips(IcorKit.setRow(appears.body, rowOf(COPY.exclude)), {
      app: this.app,
      values: Array.isArray(s.excludeFolders) ? s.excludeFolders : [],
      onChange: async (paths) => { s.excludeFolders = paths.slice(); await save(true); },
    });

    /* Advanced, folded and last: the scoring internals, then the resets */
    const adv = IcorKit.advanced(page, { pluginId: PLUGIN_ID, sub: COPY.advanced.sub });
    const counted = IcorKit.group(adv.body, COPY.counted);
    IcorKit.toggleRow(counted.body, { ...rowOf(COPY.system), value: s.includeSystemFiles === true, onChange: (v) => this.setValue('includeSystemFiles', v) });
    IcorKit.toggleRow(counted.body, { ...rowOf(COPY.readme), value: s.includeReadmes === true, onChange: (v) => this.setValue('includeReadmes', v) });
    IcorKit.toggleRow(counted.body, { ...rowOf(COPY.edits), value: s.countFileEdits !== false, onChange: (v) => this.setValue('countFileEdits', v) });

    const reset = IcorKit.group(adv.body, COPY.reset);
    const resetRow = (c, run) => {
      const row = IcorKit.setRow(reset.body, rowOf(c));
      row.addButton((b) => {
        b.setButtonText(c.button);
        b.buttonEl.className = 'ik-btn ik-btn--ghost ik-btn--sm';
        IcorKit.confirmInPlace(b.buttonEl, { ask: c.ask, confirm: c.confirm, run });
      });
      return row;
    };
    resetRow(COPY.views, async () => { await p.setViews(V.defaultViews()); });
  }
}

module.exports = { COPY, LINKS, PLUGIN_ID, IcorFocusSettingTab, searchRows };
};

/* ===== src/side.js ===== */
__focusModules["side"] = function (module, exports, require) {
/* FOCUS'S PART OF THE DAILY PAGE'S SIDE (2.6.0, ICOR-64).
 *
 * Spec: "design - Daily page side section" (5 Dec 2026), sections 4 to 7. Focus draws two sections in the side's
 * Focus part, through the ICOR kit's dailySide (the kit draws the side itself, the part heads, the folded line, the
 * dock, the keys and the commands; Focus draws only its rows with the kit's builders):
 *
 *   focus-process (order 20)  To process: the lines of the day before the note's day not carried on yet, in the
 *                             person's words; Open at line (↵) and Nothing to do (X, kept in data.json, never in the
 *                             note); the Outer World inbox as one row; the earlier days as one row.
 *   focus-quarter (order 30)  This quarter, folded by default: the quarter's goals with their Key Element, date and
 *                             carriers, and the topics in focus.
 *
 * Focus reads the daily notes, sources, goals and topics itself; it writes nothing into any note. The pure half is
 * process.js. No plugin is called and no key is bound: the side's two commands are the kit's, with no default key. */


/* global IcorKit: the ICOR kit, at the top of main.js */
const { debounce, Keymap } = require('obsidian');
const S = require('./schema');
const D = require('./dates');
const P = require('./process');
const G = require('./gather');
const Suite = require('./suite');
const Words = require('./words');
const { pickDaily } = require('./live');

/* A click with ⌘ or Ctrl opens in a new tab (Obsidian's rule). */
const isModClick = (ev) => !!(ev && ev.type === 'click' && Keymap && typeof Keymap.isModEvent === 'function' && Keymap.isModEvent(ev));

const HELP = ['Open a line to carry it on: end it with ', '#task', ', ', '#note', ' or → [[a note]].'];

class FocusSide {
  constructor(plugin) {
    this.plugin = plugin;
    this.app = plugin.app;
    this.plans = new Map();     // note path -> the To process plan its last draw used (for its summary)
    this.earlierOpen = new Set(); // note paths whose earlier days are shown
    this.sections = [];
    /* 2.16.0 (ICOR-83): what each section drew from, by the note's day, with the key it was worked out for */
    this.processKept = new Map();
    this.quarterKept = new Map();
    this.drawnKeys = new Map();  // section id -> { date, key } of its last draw
    /* the toast with Undo (the kit's; a gate puts its own here) */
    this.toast = (near, text, undo) => IcorKit.sideToast(near, text, undo);
  }

  start() {
    const plugin = this.plugin;
    this.side = IcorKit.dailySide(plugin);
    this.process = this.side.section({
      id: 'focus-process', part: 'focus', order: 20, owner: plugin.manifest.id,
      render: (el, ctx) => this.renderProcess(el, ctx),
      summary: (ctx) => P.processSummary(this.plans.get(ctx.path)),
    });
    this.quarter = this.side.section({
      id: 'focus-quarter', part: 'focus', order: 30, owner: plugin.manifest.id,
      render: (el, ctx) => this.renderQuarter(el, ctx),
    });
    this.sections = [this.process, this.quarter];
    /* 2.16.0 (ICOR-83): drawn again only when what a section reads moved since it was drawn (the live index's
       counters, the Planner's answers), never for a body edit of today's daily note: To process reads only the days
       before today, and This quarter reads properties. Every section of the side is drawn again together (the kit's),
       so a section that did not move draws what it kept. */
    const soon = debounce(() => this.refreshChanged(), 700, true);
    if (plugin.live) plugin.register(plugin.live.onChange((w) => { if (w.struct || w.meta || w.pastDaily) soon(); }));
    plugin.registerEvent(this.app.workspace.on('icor-planner:changed', () => soon()));
    plugin.register(() => this.dispose());
  }

  refresh() { for (const s of this.sections) s.refresh(); }

  /* Draw again when a drawn section's key moved (one redraw of the side for all of them). */
  refreshChanged() {
    for (const [id, last] of this.drawnKeys) {
      const now = id === 'focus-process' ? this.processKey(last.date) : this.quarterKey(last.date);
      if (now !== last.key) { this.refresh(); return true; }
    }
    return false;
  }

  /* What To process reads, as one string: the day of the note and today, the daily notes before today, the files
     (made, moved, deleted: what a link names), every note's properties (a note's `from`, a source's `consumed`), the
     Nothing to do marks, the daily notes folder. Null without the live index: always worked out again. */
  processKey(date) {
    const live = this.plugin.live;
    if (!live) return null;
    const folder = this.plugin.dailyFolder ? this.plugin.dailyFolder() : null;
    const sid = this.plugin.idOf ? this.plugin.idOf(this.plugin.schema) : (this.plugin.schema ? 's' : 'n');
    return [date, D.todayKey(), live.key('struct', 'meta', 'pastDaily'), this.plugin.settings.flaggedOnly, JSON.stringify(this.plugin.settings.processSkipped || {}), folder || '', sid].join('|');
  }

  /* What This quarter reads: the quarter, the files, the properties, the Planner's answers, the excluded folders. */
  quarterKey(date) {
    const live = this.plugin.live;
    if (!live) return null;
    const planner = Suite.apiOf(this.app, 'planner', this.plugin.without);
    const stamp = this.plugin.plannerStamp ? this.plugin.plannerStamp(planner) : '';
    const st = this.plugin.settings;
    const sid = this.plugin.idOf ? this.plugin.idOf(this.plugin.schema) : (this.plugin.schema ? 's' : 'n');
    return [P.quarterOf(date).label, date.slice(0, 4), D.todayKey(), live.key('struct', 'meta'), stamp, planner ? 'p' : '-', sid,
      JSON.stringify([st.excludeFolders, st.includeReadmes, st.includeSystemFiles])].join('|');
  }

  /* Keep at most a few days' worth (the side shows one note at a time). */
  keep(map, date, rec) {
    map.delete(date);
    map.set(date, rec);
    while (map.size > 4) map.delete(map.keys().next().value);
  }

  dispose() {
    for (const s of this.sections) { try { s.dispose(); } catch (e) { /* gone */ } }
    this.sections = [];
  }

  store() {
    const plugin = this.plugin;
    return {
      get: (id) => (plugin.settings.sideFolds || {})[id],
      set: (id, rec) => { plugin.settings.sideFolds = Object.assign({}, plugin.settings.sideFolds || {}, { [id]: rec }); plugin.saveSettings(); },
    };
  }

  /* The daily notes by their day (the kit's rule: the Daily notes folder and format, or a scratchpad). 2.16.0: the live
     index's, kept by events; a pass over the vault without it. */
  dailyByDay() {
    const folder = this.plugin.dailyFolder ? this.plugin.dailyFolder() : null;
    if (this.plugin.live) return this.plugin.live.dailyByDay(folder);
    const out = new Map();
    for (const f of this.app.vault.getMarkdownFiles()) {
      if (folder && !f.path.startsWith(folder + '/')) continue;
      const d = this.side.dateOf(f.path);
      if (d) pickDaily(out, d, f);
    }
    return out;
  }

  /* ---- To process ---- */

  /* Drawn from what was kept for this day when nothing it reads moved (no await: the side draws at once), else worked
     out again (the texts of the days before are read once per change, plugin.readText). */
  renderProcess(el, ctx) {
    const key = this.processKey(ctx.date);
    const kept = key != null ? this.processKept.get(ctx.date) : null;
    this.drawnKeys.set('focus-process', { date: ctx.date, key });
    if (kept && kept.key === key) return this.drawProcess(el, ctx, kept.plan);
    return this.planProcess(ctx).then((plan) => {
      if (key != null) this.keep(this.processKept, ctx.date, { key, plan });
      this.drawProcess(el, ctx, plan);
    });
  }

  async planProcess(ctx) {
    const plugin = this.plugin;
    const today = D.todayKey(ctx.now);
    const byDay = this.dailyByDay();
    const texts = new Map();
    const day = P.dayBefore(ctx.date);
    for (let n = 0; n <= P.EARLIER_DAYS; n++) {
      const d = D.addDaysKey(day, -n);
      const f = byDay.get(d);
      if (f && d < today) { try { texts.set(d, await plugin.readText(f)); } catch (e) { /* unreadable */ } }
    }
    const skipped = plugin.settings.processSkipped || {};
    const plan = P.processPlan({ flaggedOnly: !!plugin.settings.flaggedOnly, date: ctx.date, today, notes: (d) => (texts.has(d) ? texts.get(d) : null), skipped, tags: P.carryTagsOf(plugin.schema || null),
      madeFrom: (d) => (byDay.get(d) && typeof plugin.madeFromOf === 'function' ? plugin.madeFromOf(byDay.get(d)) : null) });
    plan.files = byDay;
    return plan;
  }

  drawProcess(el, ctx, plan) {
    const plugin = this.plugin;
    const today = D.todayKey(ctx.now);
    this.plans.set(ctx.path, plan);
    const unread = this.unreadSources();

    const g = IcorKit.sideGroup(el, {
      id: 'focus-process', title: 'To process', count: plan.lines.length || '', end: plan.lines.length ? P.fromText(plan.day, today) : '',
      store: this.store(), ctx,
    });
    const rows = g.rows;
    if (!plan.lines.length) IcorKit.sideNote(rows, plugin.settings.flaggedOnly ? 'No flags from that day. End a line with #review to revisit it.' : P.quietText(plan.day, today));
    for (const l of plan.lines) this.lineRow(rows, l, plan, ctx);
    // the earlier days' lines are lines too: right after the day before's (1 row until opened)
    if (plan.earlierCount) {
      const open = this.earlierOpen.has(ctx.path);
      if (open) for (const l of plan.earlier) this.lineRow(rows, l, plan, ctx, true);
      IcorKit.sideRow(rows, {
        id: 'process:earlier', title: open ? 'Show fewer' : P.earlierText(plan.earlierCount), kind: 'more', glyph: { icon: open ? 'chevron-up' : 'chevron-down' },
        onOpen: () => { if (open) this.earlierOpen.delete(ctx.path); else this.earlierOpen.add(ctx.path); this.process.refresh(); },
        hints: open ? '↵:show fewer' : '↵:show them',
      });
    }
    if (plan.lines.length) {
      IcorKit.sideNote(rows, (n) => {
        const doc = n.ownerDocument;
        HELP.forEach((t, i) => n.appendChild(i % 2 ? Object.assign(doc.createElement('code'), { textContent: t }) : doc.createTextNode(t)));
      });
    }
    if (unread > 0) {
      const r = IcorKit.sideRow(rows, {
        id: 'process:sources', title: P.sourcesText(unread), glyph: { icon: S.iconOf(plugin.schema || null, S.T.source) || 'globe' }, kind: 'line',
        meta: 'Reading queue', metaIcon: 'chevron-right', onOpen: () => this.openReadingQueue(), hints: '↵:reading queue',
        description: 'Opens the reading queue',
      });
      r.classList.add('ifocus-side-sources');
    }
  }

  lineRow(rows, l, plan, ctx, earlier) {
    const file = plan.files.get(l.day);
    const path = file ? file.path : null;
    const open = (ev) => this.openAt(path, l.line, ev);
    const nothing = () => this.nothingToDo(l, rows);
    IcorKit.sideRow(rows, {
      id: `process:${l.day}:${l.text}`, title: l.words, glyph: 'quote', kind: 'line', meta: earlier ? P.shortDay(l.day) : undefined,
      hover: [{ icon: 'arrow-up-right', label: 'Open at line', run: (ev) => open(ev) }, { icon: 'circle-slash', label: 'Nothing to do', run: () => nothing() }],
      keys: { x: nothing }, onOpen: open, hints: '↵:open;X:nothing to do',
      description: `${earlier ? P.shortDay(l.day) : 'From ' + P.shortDay(l.day)}. Enter opens it at its line, X: nothing to do`,
    });
  }

  /* The day's note, with the cursor at the end of that line, where the person carries it on. */
  async openAt(path, line, ev) {
    const f = path ? this.app.vault.getAbstractFileByPath(path) : null;
    if (!f) return;
    const newTab = isModClick(ev);
    const leaf = this.app.workspace.getLeaf(newTab ? 'tab' : false);
    await leaf.openFile(f, { active: true, eState: { line } });
    const ed = leaf.view && leaf.view.editor;
    if (ed && typeof ed.setCursor === 'function') {
      const ch = (ed.getLine(line) || '').length;
      ed.setCursor({ line, ch });
      if (typeof ed.scrollIntoView === 'function') ed.scrollIntoView({ from: { line, ch: 0 }, to: { line, ch } }, true);
      ed.focus();
    }
  }

  async nothingToDo(l, near) {
    const plugin = this.plugin;
    plugin.settings.processSkipped = P.pruneSkipped(P.skip(plugin.settings.processSkipped, l.day, l.text), D.todayKey());
    await plugin.saveSettings();
    this.process.refresh();
    /* 2.8.0: the Inbox view lists the same lines; 2.14.2: and they are part of the Inbox number */
    if (plugin.inboxMoved) plugin.inboxMoved();
    if (plugin.refreshViews) plugin.refreshViews(true);
    this.toast(near, 'Nothing to do: set aside.', async () => {
      plugin.settings.processSkipped = P.unskip(plugin.settings.processSkipped, l.day, l.text);
      await plugin.saveSettings();
      this.process.refresh();
      if (plugin.inboxMoved) plugin.inboxMoved();
      if (plugin.refreshViews) plugin.refreshViews(true);
    });
  }

  /* Sources not read yet (`consumed` not set): the Outer World inbox. The plugin's count (2.14.2: never a template;
     2.16.0: the live index's, kept until a note's properties change). */
  unreadSources() {
    if (typeof this.plugin.unreadSources === 'function') return this.plugin.unreadSources().length;
    return G.unreadSources(this.app, this.plugin.schema || null).length;
  }

  /* The reading queue: the sources' Base on its "Reading queue" view, else the Base, else Focus's List. */
  openReadingQueue() {
    const folder = this.plugin.kit && this.plugin.kit.folderOf ? this.plugin.kit.folderOf(S.T.source) : null;
    const bases = (this.app.vault.getFiles ? this.app.vault.getFiles() : []).filter((f) => f.extension === 'base' && (!folder || f.path.startsWith(folder + '/')));
    const base = bases.find((f) => /sources/i.test(f.basename)) || bases[0];
    if (base) return this.app.workspace.openLinkText(`${base.path}#Reading queue`, '', false);
    return this.plugin.openFocus('list');
  }

  /* ---- This quarter ---- */

  /* The head (the quarter, how many goals and topics) needs only the goals' and topics' properties; the rows (each
     goal's Key Element and carriers: the life index and the Planner's projects) are worked out only when the group is
     open, and the moment it opens (2.16.0, ICOR-83: folded by default, it cost 2.6 s of every 8 s of typing at 20,000
     notes). Both are kept until something they read moves. */
  renderQuarter(el, ctx) {
    const plugin = this.plugin;
    const schema = plugin.schema || null;
    const key = this.quarterKey(ctx.date);
    this.drawnKeys.set('focus-quarter', { date: ctx.date, key });
    let kept = key != null ? this.quarterKept.get(ctx.date) : null;
    if (!kept || kept.key !== key) {
      kept = { key, head: this.quarterHead(ctx.date), rows: null };
      if (key != null) this.keep(this.quarterKept, ctx.date, kept);
    }
    const { goals, topics } = kept.head;
    if (!goals.length && !topics.length) return;
    const q = P.quarterOf(ctx.date);
    const end = P.quarterEnd(goals.length, topics.length);
    const g = IcorKit.sideGroup(el, { id: 'focus-quarter', title: 'This quarter', count: q.label, end, open: false, store: this.store(), ctx });
    const fill = () => {
      if (!kept.rows) kept.rows = this.quarterRows(ctx, goals);
      this.drawQuarterRows(g.rows, kept.rows, topics, schema);
    };
    if (g.open) { fill(); return; }
    /* folded: the rows the moment it opens (the kit's fold says so on the group) */
    let filled = false;
    if (g.el && typeof g.el.addEventListener === 'function') {
      g.el.addEventListener('icor-daily:changed', () => {
        if (filled || (g.el.classList && g.el.classList.contains('is-folded'))) return;
        filled = true;
        fill();
      });
    }
  }

  /* The quarter's goals and the topics in focus, from their notes' properties (the live index's notes of a type). */
  quarterHead(date) {
    const plugin = this.plugin;
    const schema = plugin.schema || null;
    const excluded = plugin.excluded ? plugin.excluded() : null;
    const fmOf = (f) => (this.app.metadataCache.getFileCache(f) || {}).frontmatter || {};
    let goalFiles, topicFiles;
    if (plugin.live) {
      goalFiles = plugin.live.filesOf(schema, S.T.goal);
      topicFiles = plugin.live.filesOf(schema, 'topic');
    } else {
      const idx = G.vaultIndex(this.app, schema, excluded);
      goalFiles = idx.of(S.T.goal);
      topicFiles = idx.of('topic');
    }
    const keep = (f) => !excluded || !excluded(f.path);
    const goals = P.quarterGoals(goalFiles.filter(keep).map((f) => ({ path: f.path, name: Words.bareName(f.basename), front: fmOf(f) })), date);
    const topics = topicFiles.filter(keep).filter((f) => P.truthy(fmOf(f).in_focus)).map((f) => ({ path: f.path, name: Words.bareName(f.basename) }));
    return { goals, topics };
  }

  /* Each goal's Key Element and carriers (its projects and habits): the life index and the Planner's projects. */
  quarterRows(ctx, goals) {
    const plugin = this.plugin;
    const schema = plugin.schema || null;
    const idx = typeof plugin.vaultIndex === 'function' ? plugin.vaultIndex() : G.vaultIndex(this.app, schema, plugin.excluded());
    let carriers = new Map();
    try {
      const planner = Suite.apiOf(this.app, 'planner', plugin.without);
      const asked = typeof plugin.plannerProjects === 'function' ? plugin.plannerProjects(planner) : undefined;
      const life = G.gatherLife(idx, schema, G.gatherProjects(this.app, idx, planner, D.todayKey(ctx.now), asked).projects);
      for (const ke of life) for (const g of ke.goals) carriers.set(g.path, g);
    } catch (e) { carriers = new Map(); }
    return goals.map((goal) => {
      const c = carriers.get(goal.path) || { projects: [], habits: [] };
      const ke = idx.life.lifeOf(goal.path).keyElements[0] || null;
      return { goal, ke, projects: c.projects.length, habits: c.habits.length };
    });
  }

  drawQuarterRows(rowsEl, rows, topics, schema) {
    const goalIcon = S.iconOf(schema, S.T.goal) || 'target';
    for (const { goal, ke, projects, habits } of rows) {
      const sub = [ke ? G.nameOf(ke) : null, P.carriedText(projects, habits)].filter(Boolean).join(' · ');
      const r = IcorKit.sideRow(rowsEl, {
        id: `quarter:${goal.path}`, title: goal.name, sub, subIcon: ke ? (S.iconOf(schema, S.T.keyElement) || 'diamond') : undefined,
        glyph: { icon: goalIcon }, kind: 'entry', meta: P.dayMonth(String(goal.front.target_date || '').slice(0, 10)) || undefined,
        path: goal.path, onOpen: (ev) => this.openNote(goal.path, ev), hints: '↵:open',
      });
      r.classList.add('ifocus-side-goal');
      // the goal's own type colour, from the vault's schema (goals are amber since 5 Dec 2026; never a fixed purple)
      const gc = S.classColour(schema, S.T.goal);
      if (gc.key) r.style.setProperty('--ifocus-goal-ink', `var(--ik-place-${gc.key}, ${gc.hex})`); else r.style.setProperty('--ifocus-goal-ink', gc.hex);
    }
    if (topics.length) {
      IcorKit.sideNote(rowsEl, (n) => {
        n.classList.add('ifocus-side-topics');
        n.appendChild(n.ownerDocument.createTextNode('In focus: '));
        topics.forEach((t, i) => {
          if (i) n.appendChild(n.ownerDocument.createTextNode(' · '));
          const b = n.ownerDocument.createElement('button');
          b.type = 'button';
          b.tabIndex = -1;
          b.className = 'ifocus-side-topic';
          b.textContent = t.name;
          b.addEventListener('click', (ev) => { ev.stopPropagation(); this.openNote(t.path, ev); });
          n.appendChild(b);
        });
      });
    }
  }

  openNote(path, ev) {
    const newTab = isModClick(ev);
    return this.app.workspace.openLinkText(path, '', newTab);
  }
}

module.exports = { FocusSide };
};

/* ===== src/suite.js ===== */
__focusModules["suite"] = function (module, exports, require) {
/* THE REST OF THE SUITE, WHEN IT IS THERE (2.0.0).
 *
 * Focus USES the other ICOR plugins; it needs none of them. Each one is
 * reached only through its published `api` (app.plugins.plugins[id].api),
 * every method is looked for before it is called, and a card whose source is
 * missing is simply not shown. With every other plugin off, the map and the
 * list still come from the files and their `type` properties.
 *
 * `without` is a set of plugin ids to treat as off: the qualification run
 * uses it to check Today with ICOR Agents off without turning ICOR Agents off for
 * the other checks running in the same vault. */


const IDS = {
  planner: 'icor-for-life-planner',
  journal: 'icor-for-life-journal',
  objects: 'icor-for-life-objects',
  chat: 'icor-for-life-chat',
  canvases: 'icor-for-life-canvases',
  connect: 'icor-for-life-connect',
  pdf: 'icor-for-life-pdf-annotation',
  ink: 'icor-for-life-ink',
};

/* The methods Focus may call on each plugin's api. */
const METHODS = {
  /* task and editTask (ICOR Planner 2.0.3, api "1.4"): what may change on a task and the Planner's own picker for it
     (Status, Due, When, Project on Home and in Context, 3.0.2) */
  /* generation (ICOR Planner 1.25, ICOR-83): a number that moves whenever an answer may have; Focus keeps its answers
     while it stays the same */
  planner: ['today', 'week', 'projects', 'projectTasks', 'events', 'habit', 'setTask', 'open', 'addTask', 'generation', 'task', 'editTask'],
  journal: ['entries', 'streak', 'newEntry', 'open'],
  objects: ['createObject', 'typeColor', 'typeOf', 'schema'],
  chat: ['openWith', 'isReady', 'capabilities'],
  canvases: ['canvasesFor', 'canvasesOfProject'],
  connect: ['journey', 'open'],
};

/* One plugin's api, with only the methods it really has, or null. */
function apiOf(app, key, without) {
  const id = IDS[key];
  if (!id || (without && without.has(id))) return null;
  const plugins = app && app.plugins;
  if (plugins && plugins.enabledPlugins instanceof Set && !plugins.enabledPlugins.has(id)) return null;
  const api = plugins && plugins.plugins && plugins.plugins[id] && plugins.plugins[id].api;
  if (!api || typeof api !== 'object') return null;
  const manifest = plugins.plugins[id].manifest;
  /* 2.4.0: the plugin's own version too, for what its api.version does not tell (the Planner kept "1" from 1.3 to 1.12) */
  const out = { version: typeof api.version === 'string' ? api.version : null, pluginVersion: manifest && typeof manifest.version === 'string' ? manifest.version : null };
  /* 2.16.0: the api object itself, so a cache can tell one load of a plugin from the next */
  Object.defineProperty(out, 'raw', { value: api, enumerable: false });
  let any = false;
  for (const m of METHODS[key] || []) {
    if (typeof api[m] === 'function') { out[m] = (...args) => api[m](...args); any = true; }
  }
  return any ? out : null;
}

/* Every plugin's api at once: { planner, journal, objects, chat, canvases, connect }. */
function suiteOf(app, without) {
  const out = {};
  for (const key of Object.keys(METHODS)) out[key] = apiOf(app, key, without);
  return out;
}

/* Call a method and never throw: null when it is missing or fails. */
function call(api, method, ...args) {
  if (!api || typeof api[method] !== 'function') return null;
  try { return api[method](...args); } catch (e) { console.warn(`ICOR Focus: ${method} failed`, e); return null; }
}

async function callAsync(api, method, ...args) {
  if (!api || typeof api[method] !== 'function') return null;
  try { return await api[method](...args); } catch (e) { console.warn(`ICOR Focus: ${method} failed`, e); return null; }
}

/* A command another plugin registered, run only when it is there. */
function hasCommand(app, id) {
  return !!(app && app.commands && app.commands.commands && app.commands.commands[id]);
}
function runCommand(app, id) {
  if (!hasCommand(app, id)) return false;
  try { return app.commands.executeCommandById(id) !== false; } catch (e) { return false; }
}

/* Whether a plugin is on at all (for a plugin with no api: PDF Annotation, Ink). */
function isOn(app, key, without) {
  const id = IDS[key];
  if (!id || (without && without.has(id))) return false;
  const plugins = app && app.plugins;
  if (plugins && plugins.enabledPlugins instanceof Set) return plugins.enabledPlugins.has(id);
  return !!(plugins && plugins.plugins && plugins.plugins[id]);
}

module.exports = { IDS, METHODS, apiOf, suiteOf, call, callAsync, hasCommand, runCommand, isOn };
};

/* ===== src/today.js ===== */
__focusModules["today"] = function (module, exports, require) {
/* TODAY (2.5.0, INKLINERL): "Is everything under control?"
 *
 * One list in groups, in order of urgency (the Linear study's plan §4): Your day (the Highlight slot, the Weekly
 * Goals still open, the next event, the day's next tasks), Overdue, the Inbox as one row, then the projects that need
 * you, the first five and "n more". Each group is a 34px `.ik-group` head with its count; an empty group is not
 * drawn. Rows are quiet: no button on a row. The selected row shows in Context (2.9.0, src/context.js) with why it
 * is here, its properties and its actions, each with a key (Add a next task T, Ask Holista A, Open ↵, Pause P; Set
 * goal G on the Goal property).
 * The marker is not used on Today: nothing here is more important than choosing. When nothing needs you, one calm
 * line says so and your day still shows. Up to 2.4 this was four cards about the same day and a big orange count. */


const { setIcon } = require('obsidian');
const S = require('./schema');
const B = require('./board');
const UI = require('./ui');
const N = require('./needs');
const { glyph, glyphOfStatus, taskInk } = require('./glyphs');

/* A word that opens a property's value starts with a capital ("Tomorrow", "Fri"). Pure. */
const cap = (w) => (w ? w.charAt(0).toUpperCase() + w.slice(1) : w);

/* The prompts the AI actions put in the chat, never sent by Focus. */
const PROMPTS = {
  inbox: 'Help me process my Inbox: go through the open lines of my recent daily notes and what waits in my Inbox, and suggest where each piece goes. Ask me before you change anything.',
  project: (name, reasons) => `Help me get [[${name}]] moving again (${reasons.join(', ')}). Suggest the next task and what is missing, and ask me before you change anything.`,
  week: 'What did we work on together this week? Read .icor-for-life/icor-for-life-focus/attention.json (the "who" of each note) and give me a short summary.',
};

/* A Weekly Goal's day as the Planner says it: "Today", else "Mon" … "Sun". Pure. */
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
function goalDayText(day, today) {
  if (day === today) return 'Today';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(day || ''));
  if (!m) return '';
  return WEEKDAYS[new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).getDay()];
}

/* The actions of a project, in the spec's fixed order, each with its key (2.5.0): Add a next task (with the Planner),
 * Set goal (when it has none), Ask, Open, Pause (2.9.0: one order always, so Open never jumps ahead of Ask). The
 * sparkle shows once, with ICOR Agents only; Pause only for a started project. 2.9.0: the goal's action sits on the Goal property in Context
 * ("Set goal G", `prop`), not in the Do list, so "no goal" is said once. Pure: { id, label, icon, key, short, ai, prop }. */
function projectActions(p, { planner = false, chat = false, lead = null, reasons = [] } = {}) {
  const out = [];
  void reasons;
  if (planner) out.push({ id: 'next', label: 'Add a next task', icon: 'plus', key: 'T', short: 'next task' });
  if (!p.goal) out.push({ id: 'goal', label: 'Set goal', icon: 'target', key: 'G', short: 'set goal', prop: 'Goal' });
  if (chat) out.push({ id: 'ai', label: `Ask ${lead || 'AI'} what's next`, icon: 'sparkles', key: 'A', short: `ask ${lead || 'AI'}`, ai: true });
  out.push({ id: 'open', label: 'Open the project note', icon: 'file-text', key: '↵', short: 'open' });
  if (S.projectStatusOf({ status: p.status }) === S.PROJECT_STATUS.active) out.push({ id: 'pause', label: 'Pause the project', icon: 'pause-circle', key: 'P', short: 'pause' });
  return out;
}

/* The line under a project's name in Context: what needs you, without what a property already says (no goal sits on
   Goal as "Set goal"). "Needs you: nothing planned next." Pure. */
function projectWhy(reasons) {
  return B.needsSentence((reasons || []).filter((r) => r !== 'no goal').map((r) => (r === 'no next task' ? 'nothing planned next' : r)));
}

class TodayPanel {
  constructor(host, parent) {
    this.host = host;
    this.plugin = host.plugin;
    this.root = parent.createDiv('ifocus-today');
    this.folded = new Set();
    this.expanded = new Set();
  }

  destroy() {}

  render(data) {
    this.data = data;
    const root = this.root;
    root.empty();
    /* a core plugin that is off: one quiet line each, with a button that acts only when clicked (R3-15) */
    if (data.core && data.core.length) {
      const core = root.createDiv('ifocus-core');
      for (const c of data.core) {
        const line = core.createDiv('ifocus-core-line');
        setIcon(line.createSpan('ifocus-core-icon'), 'plug');
        line.createSpan({ cls: 'ifocus-core-text', text: c.text });
        if (c.button) {
          const b = line.createEl('button', { cls: 'ifocus-fbtn', text: c.button });
          b.addEventListener('click', () => this.plugin.turnOnCore(c));
        }
      }
    }
    /* done is a state: one calm line, then your day */
    if (!data.needs.length) {
      const calm = root.createDiv('ifocus-calm');
      glyph(calm, 'done');
      const words = calm.createDiv('ifocus-calm-words');
      words.createDiv({ cls: 'ifocus-calm-line', text: data.calm ? data.calm.line : data.line });
      words.createDiv({ cls: 'ifocus-calm-sub', text: (data.calm || N.calmStatus()).sub });
    }
    const sections = B.todaySections(data, { nameOf: (p) => this.host.nameOf(p), expanded: [...this.expanded] });
    for (const sec of sections) this.section(root, sec);
  }

  section(root, sec) {
    const wrap = root.createDiv('ifocus-sec');
    wrap.dataset.section = sec.id;
    const folded = this.folded.has(sec.id);
    const head = wrap.createEl('button', { cls: 'ik-group ifocus-group' });
    head.setAttr('aria-expanded', String(!folded));
    const caret = head.createSpan('ifocus-caret' + (folded ? ' is-folded' : ''));
    setIcon(caret, 'chevron-down');
    if (sec.type) this.host.badge(head, sec.type, 20);
    else { const i = head.createSpan('ifocus-group-icon'); setIcon(i, sec.icon); }
    head.createSpan({ cls: 'ifocus-group-name', text: sec.title });
    head.createSpan({ cls: 'ct', text: sec.count });
    head.addEventListener('click', () => { if (folded) this.folded.delete(sec.id); else this.folded.add(sec.id); this.render(this.data); this.host.settleSelection(); });
    if (folded) return;
    const list = wrap.createDiv('ifocus-rows');
    list.setAttr('role', 'listbox');
    UI.srName(list, `${sec.title}, ${sec.count}`);
    for (const r of sec.rows) this.row(list, r);
    if (sec.more) {
      const more = wrap.createEl('button', { cls: 'ifocus-more', text: `${sec.more} more` });
      more.addEventListener('click', () => { this.expanded.add(sec.id); this.render(this.data); this.host.settleSelection(); });
    }
  }

  row(list, r) {
    const el = list.createDiv('ifocus-drow' + (r.quiet ? ' is-quiet' : ''));
    /* the lead: a glyph for a task (state by shape), the badge for a project, a quiet icon otherwise */
    if (r.kind === 'project') this.host.badge(el, S.T.project, 20, null, r.path);
    else if (r.kind === 'highlight') {
      /* the Highlight: the star in gold, as in the Planner (never the marker) */
      const star = el.createSpan('ifocus-lead-icon ifocus-hl-star');
      setIcon(star, 'star');
    } else if (r.kind === 'goal' || r.kind === 'task' || r.kind === 'overdue') glyph(el, r.done ? 'done' : 'open', r.done ? null : this.taskInk());
    else {
      const i = el.createSpan('ifocus-lead-icon');
      setIcon(i, r.kind === 'choose-highlight' ? 'star' : r.kind === 'inbox' ? 'inbox' : 'calendar');
    }
    el.createSpan({ cls: 'ifocus-drow-title', text: r.title });
    const meta = el.createSpan('ik-row__meta ifocus-meta');
    const forType = r.project ? this.host.typeOfPath(r.project) : null;
    if (forType && (r.kind === 'goal' || r.kind === 'task' || r.kind === 'highlight')) {
      const chip = meta.createSpan('ik-chip ifocus-chip-b');
      this.host.badge(chip, forType, 20, null, r.project);
      chip.createSpan({ text: this.host.nameOf(r.project) });
    }
    if (r.over) {
      /* more than five Weekly Goals: one quiet glyph and the words, never red (INKLINERL, learned while making the mockups) */
      meta.addClass('has-over');
      const w = meta.createSpan('ifocus-over');
      setIcon(w.createSpan('ifocus-over-icon'), 'alert-circle');
      w.createSpan({ text: `${r.over} over five` });
    }
    for (const m of r.meta || []) meta.createSpan({ text: m });
    /* 2.12.0: a past day of an open task in the warning red, always with its word ("Yesterday", "Overdue · Wed") */
    if (r.late && !r.done) meta.createSpan({ cls: 'ifocus-late', text: r.late });
    this.host.addItem(el, this.subject(r));
  }

  /* The task type's colour for the open circles, from the vault's schema through the kit (2.12.0). */
  taskInk() {
    const app = this.plugin && this.plugin.app;
    return app ? taskInk(app) : null;
  }

  /* ---- the detail of each kind of row ---- */

  subject(r) {
    const d = this.data;
    const host = this.host;
    const words = (r.meta || []).concat(r.late && !r.done ? [r.late] : []);
    const label = `${r.title}${words.length ? ', ' + words.join(', ') : ''}`;
    const run = (fn) => () => { fn(); };
    if (r.kind === 'project') {
      const p = Object.assign({ status: 'active' }, r.project || {}, { path: r.path });
      const lifeOf = d.lifeOf ? d.lifeOf(r.path) : { keyElements: [], goals: [] };
      const goal = p.goal || null;
      const ke = (lifeOf.keyElements || [])[0] || null;
      const node = (host.model.nodes || []).find((n) => n.path === r.path);
      /* the same day the row shows: the attention model's, or the project's last activity (one fact, one value) */
      const days = [d.touched ? d.touched.get(r.path) : null, p.lastActivity ? B.activityIndex(p.lastActivity, d.now) : null].filter((x) => x != null && x >= 0);
      const touched = days.length ? Math.min(...days) : null;
      const props = [
        /* 3.0.2: the status is picked here (Draft, Started, Paused, Finished, Dropped), written to the project note */
        { k: 'Status', v: S.PROJECT_STATUS_LABEL[S.projectStatusOf({ status: p.status })] || 'Started', status: glyphOfStatus(S.projectStatusOf({ status: p.status })), action: 'status' },
        goal ? { k: 'Goal', v: host.nameOf(goal), type: S.T.goal, path: goal } : { k: 'Goal', v: 'Set goal', empty: true, action: 'goal' },
        ke ? { k: 'Key Element', v: host.nameOf(ke), type: S.T.keyElement, path: ke } : { k: 'Key Element', v: 'None yet', empty: true },
      ];
      /* 2.9.0: no "Next task: None" (the why line says it); a next task there is a fact of its own */
      if (d.projects && d.projects.source === 'planner') {
        if (p.nextTask) props.push({ k: 'Next task', v: p.nextTask.title });
        if (Number.isFinite(p.openTasks) && p.openTasks > 0) props.push({ k: 'Open tasks', v: String(p.openTasks), num: true });
      }
      if (touched != null) props.push({ k: 'Last touched', v: B.dayWord(touched, d.now) + (node && node.who !== 'me' ? ` · ${node.who === 'ai' ? 'by the AI' : 'with AI'}` : ''), num: true });
      else props.push({ k: 'Last touched', v: 'Not lately', empty: true });
      const acts = [{ id: 'status', label: 'Change the status', icon: 'circle-check', short: 'status', prop: 'Status' }]
        .concat(projectActions(p, { planner: !!(d.planner && d.planner.hasProjects), chat: !!d.chat, lead: d.lead, reasons: r.reasons || [] }));
      const does = {
        /* 2.9.0: the next task is typed in Context (P1.2); with a Planner that cannot add one, its Projects view */
        next: () => (host.plugin.context && host.plugin.canAddTask && host.plugin.canAddTask() ? host.plugin.context.startAdd(host, host.currentSubject()) : host.openProject(r.path)),
        goal: () => this.linkGoal(r.path),
        ai: () => host.openWithAi(PROMPTS.project(host.nameOf(r.path), r.reasons || []), [r.path]),
        open: () => host.openNote(r.path),
        pause: () => this.plugin.pauseProject(r.path).then(() => this.plugin.refreshViews(true)),
        status: (el) => this.plugin.pickProjectStatus(r.path, S.projectStatusOf({ status: p.status }), el || this.rowElOf(r.id)),
      };
      return { id: r.id, type: S.T.project, path: r.path, title: r.title, label, kindLine: `Project · ${props[0].v}`, why: projectWhy(r.reasons),
        props, peek: () => host.lastLineOf(r.path).then((t) => (t ? `Last line: “${t}”` : null)),
        actions: acts.map((a) => Object.assign({}, a, { run: a.id === 'status' ? does.status : run(does[a.id]) })) };
    }
    if (r.kind === 'overdue' || r.kind === 'highlight' || r.kind === 'goal' || r.kind === 'task') return this.taskSubject(r, label);
    if (r.kind === 'choose-highlight') {
      const acts = [];
      if (this.plugin.hasPlanner && this.plugin.hasPlanner() && host.hasCommand('icor-for-life-planner:set-today-highlight')) acts.push({ label: 'Choose today\'s Highlight', icon: 'star', key: '↵', short: 'choose', run: () => host.runPlanner('set-today-highlight') });
      if (r.allDone && r.task) {
        /* 2.14.2: every Weekly Goal is done; one of today's open tasks can be the Highlight, or none */
        if (r.task.path) acts.push({ label: `Open ${r.task.title}`, icon: 'file-text', key: 'O', short: 'open task', run: () => host.openNote(r.task.path) });
        return { id: r.id, icon: 'star', title: 'Choose today\'s Highlight', label, kindLine: 'Highlight',
          why: `Every Weekly Goal of this week is done. If you want a Highlight today, choose one of today's open tasks, like ${r.task.title}; or leave today without one.`,
          props: [{ k: 'Weekly Goals', v: `${d.planner.week.goals.length} of ${d.planner.week.goals.length} done`, num: true }], actions: acts };
      }
      acts.push({ label: 'Open this week in the Planner', icon: 'calendar-range', key: 'W', short: 'week', run: () => host.runPlanner('open-week') || host.runPlanner('open-board') });
      return { id: r.id, icon: 'star', title: 'Choose today\'s Highlight', label, kindLine: 'Highlight',
        why: (d.planner.week && d.planner.week.goals.length) ? 'Plan one of your Weekly Goals on today: it becomes the Highlight.' : 'Star up to five tasks in the Planner as Weekly Goals, one a workday; the one planned on today is the Highlight.',
        props: [{ k: 'Weekly Goals', v: d.planner.week ? (d.planner.week.count > d.planner.week.limit ? `${d.planner.week.count} this week` : `${d.planner.week.count} of ${d.planner.week.limit}`) : 'None', num: true }], actions: acts };
    }
    if (r.kind === 'event' || r.kind === 'no-event') {
      return { id: r.id, icon: 'calendar', title: r.title, label, kindLine: 'Calendar', why: (r.meta || []).join(' · '), props: [],
        actions: [{ label: 'Open today in the Planner', icon: 'calendar', key: '↵', short: 'open', run: () => host.runPlanner('open-today') || host.runPlanner('open-board') }] };
    }
    /* the Inbox */
    const i = d.inbox;
    /* 2.8.0: the Inbox is a page of its own; Enter opens it */
    const acts = [{ label: 'Open the Inbox', icon: 'inbox', key: '↵', short: 'open', run: () => (this.plugin.openInbox ? this.plugin.openInbox() : this.processByHand()) }];
    if (d.chat) acts.push({ label: `Process with ${d.lead || 'AI'}`, icon: 'sparkles', key: 'A', short: `ask ${d.lead || 'AI'}`, ai: true, run: () => this.aiInbox() });
    /* 2.14.2: the three parts of the Inbox number, as the Inbox view's status line says them */
    const props = [];
    if (i.folders.length) props.push({ k: 'Inbox folder', v: `${i.files} waiting`, num: true });
    props.push({ k: 'Daily notes', v: i.lines === 1 ? '1 line' : `${i.lines} lines`, num: true });
    if (i.sources) props.push({ k: 'Sources', v: `${i.sources} to read`, num: true });
    if (i.oldestDays != null) props.push({ k: 'Oldest', v: `${i.oldestDays} ${i.oldestDays === 1 ? 'day' : 'days'}`, num: true });
    return { id: r.id, icon: 'inbox', title: r.title, label, kindLine: 'Inbox', why: 'Everything the Inbox lists: files waiting in your Inbox, lines of your daily notes not carried on yet, and sources not read.', props, actions: acts };
  }

  /* A task row in Context (3.0.2, Tom on 9 Dec: "I cannot change anything, like picking a project or changing the due
     date or status"): Status, Planned (or When), Due and Project, each changed with ICOR Planner's own picker
     (api.editTask) when the Planner lets it; with no Planner, or one too old to ask, the values only, never an offer
     that does nothing. The values come from the Planner when it answers (api.task), else from the row. */
  taskSubject(r, label) {
    const d = this.data;
    const host = this.host;
    const t = this.plugin.plannerTask ? this.plugin.plannerTask(r.path) : null;
    const ed = (t && t.editable) || {};
    const done = t ? !!t.done : !!r.done;
    const due = t ? t.due : (r.kind === 'overdue' ? ('dueDay' in r ? r.dueDay : r.due) || null : null);
    const planned = t ? t.plannedDay : (r.kind === 'overdue' ? r.plannedDay : null);
    const project = t ? (t.linkedNote || null) : (r.project || null);
    const overdue = r.kind === 'overdue';
    const kindLine = r.kind === 'highlight' ? 'Task · Today\'s Highlight' : r.kind === 'goal' ? 'Task · Weekly Goal' : overdue ? 'Task · Overdue' : 'Task · Today';
    const props = [{ k: 'Status', v: done ? 'Done' : 'Open', status: done ? 'done' : 'open', ink: done ? null : this.taskInk(), action: ed.status ? 'status' : undefined }];
    if (overdue) {
      if (planned) props.push({ k: 'Planned', v: B.lateText(planned, d.now, { done }) || cap(B.dayKeyWord(planned, d.now)), late: !!B.lateText(planned, d.now, { done }), num: true, action: ed.plan ? 'plan' : undefined });
    } else if (r.meta && r.meta[0]) props.push({ k: 'When', v: cap(r.meta[0].replace(/^Weekly Goal · |^Highlight · /, '')), num: true, action: ed.plan ? 'plan' : undefined });
    if (due || overdue || ed.due) {
      props.push(due
        ? { k: 'Due', v: B.lateText(due, d.now, { done }) || cap(B.dayKeyWord(due, d.now)), late: !!B.lateText(due, d.now, { done }), num: true, action: ed.due ? 'due' : undefined }
        : { k: 'Due', v: ed.due ? 'Set due date' : 'No due date', empty: true, num: true, action: ed.due ? 'due' : undefined });
    }
    /* the linked note's kind names the row, as the Planner's task page does: Project, Habit, else "Linked to" (a task
       linked to a Key Element or a person is still "not in a project"); Your day keeps its "For" */
    const ptype = project ? host.typeOfPath(project) : null;
    const isPart = !!project && (ptype === S.T.project || ptype === 'habit');
    const pk = !overdue ? 'For' : !project || ptype === S.T.project ? 'Project' : ptype === 'habit' ? 'Habit' : 'Linked to';
    props.push(project
      ? { k: pk, v: host.nameOf(project), type: ptype || S.T.project, path: project, action: ed.link ? 'link' : undefined }
      : { k: pk, v: ed.link ? 'Set project' : 'No project', empty: true, action: ed.link ? 'link' : undefined });
    const why = overdue
      ? (due && B.lateText(due, d.now, { done }) ? `Was due ${B.dayKeyWord(due, d.now)}.` : planned ? `Planned ${B.dayKeyWord(planned, d.now)} and not done.` : 'Late and not done.') + (isPart ? '' : ' It belongs to no project.')
      : r.kind === 'highlight' ? 'The Weekly Goal you planned on today: the one thing that makes today a good day.' : r.kind === 'goal' ? 'One of this week\'s Weekly Goals, not done yet.' : '';
    return { id: r.id, type: S.T.task, path: r.path, title: r.title, label, kindLine, why, props,
      actions: this.taskActions(Object.assign({}, r, { project }), props, ed) };
  }

  /* A task's actions: its property pickers (each on its property, `prop`, so the Do list never says it twice), then
     Open ↵, Open the board P, Open its project O. A picker opens beside its property row in Context, or beside the
     selected row on Home (the view's keys D and L, and the row's menu). */
  taskActions(r, props = [], ed = {}) {
    const host = this.host;
    const acts = [];
    const at = (el) => el || this.rowElOf(r.id);
    const edit = (field) => (el) => this.plugin.editTask(r.path, field, at(el));
    const onProp = (field) => (props.find((p) => p.action === field) || {}).k;
    if (ed.status) acts.push({ id: 'status', label: 'Change the status', icon: 'circle-check', short: 'status', prop: onProp('status'), run: edit('status') });
    if (ed.plan && onProp('plan')) acts.push({ id: 'plan', label: 'Plan it on a day', icon: 'calendar-check', short: 'plan', prop: onProp('plan'), run: edit('plan') });
    if (ed.due && onProp('due')) acts.push({ id: 'due', label: 'Set the due date', icon: 'calendar-clock', key: 'D', short: 'due date', prop: onProp('due'), run: edit('due') });
    if (ed.link) acts.push({ id: 'link', label: r.project ? 'Change the project' : 'Set project', icon: 'folder', key: 'L', short: 'project', prop: onProp('link'), run: edit('link') });
    acts.push({ label: 'Open the task', icon: 'file-text', key: '↵', short: 'open', run: () => host.openNote(r.path) });
    if (this.plugin.hasPlanner && this.plugin.hasPlanner() && host.hasCommand('icor-for-life-planner:open-today')) acts.push({ label: 'Open the board', icon: 'calendar', key: 'P', short: 'board', run: () => host.runPlanner('open-today') });
    if (r.project) acts.push({ label: `Open ${host.nameOf(r.project)}`, icon: 'folder-kanban', key: 'O', short: 'project', run: () => host.openNote(r.project) });
    return acts;
  }

  /* The row of an id on Home, for a picker opened from the view's keys (3.0.2). */
  rowElOf(id) {
    const it = (this.host.items || []).find((x) => x.id === id);
    return it && it.el && it.el.isConnected ? it.el : null;
  }

  /* Link a goal: the project note with ICOR Objects' Connections panel, where Goal reads "Set goal". */
  linkGoal(path) {
    this.host.openNote(path, false);
    window.setTimeout(() => this.host.runCommand('icor-for-life-objects:show-connections'), 150);
  }

  processByHand() {
    const inbox = this.data.inbox;
    const note = inbox.todayNote || inbox.dailyNotes[inbox.dailyNotes.length - 1] || inbox.openItems[0];
    if (note) this.host.openNote(note, true);
    window.setTimeout(() => this.host.runCommand('icor-for-life-objects:show-connections'), 150);
  }

  aiInbox() {
    const inbox = this.data.inbox;
    this.host.openWithAi(PROMPTS.inbox, [...inbox.dailyNotes, ...inbox.openItems.filter((p) => p.endsWith('.md'))].slice(0, 12));
  }
}

module.exports = { goalDayText, PROMPTS, projectActions, projectWhy, TodayPanel };
};

/* ===== src/ui.js ===== */
__focusModules["ui"] = function (module, exports, require) {
/* Small building blocks every Focus view shares, INKLINER-calm: neutral
 * buttons that show their key, rows like the Planner's, chips whose colour is
 * light on a dot, never paint behind the words. */


const { setIcon, TFile } = require('obsidian');

/* NAMES WITHOUT TOOLTIPS (2.2.4, final review R1). Obsidian shows every
 * `aria-label` as a hover tooltip. A row or control whose words are already
 * on screen gets its accessible name from a visually hidden span instead
 * (`aria-labelledby`), so a screen reader still hears it and no tooltip
 * covers the rows below. Only an icon-only control, or one whose name says
 * more than its words, keeps `aria-label`, and its tooltip opens above it. */
let srCount = 0;
function srName(el, text, host) {
  const span = (host || el).createSpan({ cls: 'ifocus-sr', text });
  span.id = `ifocus-sr-${++srCount}`;
  el.setAttr('aria-labelledby', span.id);
  if (el.removeAttribute) el.removeAttribute('aria-label');
  return span;
}

/* A tooltip that is wanted: an icon-only control or extra words. It opens above. */
function tip(el, text) {
  el.setAttr('aria-label', text);
  el.setAttr('data-tooltip-position', 'top');
  return el;
}

/* The name a button needs, or null when its visible words are its name. Pure. */
function buttonName({ text, title }) {
  if (title && title !== text) return title;
  if (!text && title) return title;
  return null;
}

/* A neutral button. `key` shows as a key hint (↵, 1, N): the hint, not a
 * colour, says it is the main action, so only the primary button of a row
 * gets one (ICOR-33). The cap is the kit's quiet one; a secondary button's
 * key goes in `shortcut` instead: its tooltip and aria-keyshortcuts. */
function button(parent, { text, icon, key, shortcut, title, cls, onClick }) {
  const b = parent.createEl('button', { cls: 'ifocus-btn' + (cls ? ' ' + cls : '') });
  if (icon) { const i = b.createSpan('ifocus-btn-icon'); setIcon(i, icon); i.setAttr('aria-hidden', 'true'); }
  if (text) b.createSpan({ cls: 'ifocus-btn-text', text });
  if (key) { const k = b.createEl('kbd', { cls: 'ik-key ik-key--quiet', text: key }); k.setAttr('aria-hidden', 'true'); }
  const name = buttonName({ text, title });
  if (shortcut) { tip(b, `${name || text} (${shortcut})`); b.setAttr('aria-keyshortcuts', shortcut === 'esc' ? 'Escape' : shortcut); }
  else if (name) tip(b, name);
  if (onClick) b.addEventListener('click', (e) => { e.stopPropagation(); onClick(e); });
  return b;
}

/* THE AI ACTION (2.2.7): one sparkle, never words. Every "ask the AI about
 * this" in Focus is the same icon-only button: Lucide `sparkles` in the AI
 * light (ICOR AI teal, --ik-glow-aynic), a neutral grey edge like the
 * buttons beside it, radius 10, never a filled tile and never the marker.
 * Its name ("Ask Holista", "Process with Holista") is its tooltip and its
 * aria-label. A <button>, so Tab reaches it and Enter or Space run it.
 * The caller puts it before the row's primary button, which stays last. */
function aiName(lead) { return lead ? `Ask ${lead}` : 'Ask AI'; }

function aiButton(parent, { title, onClick }) {
  return button(parent, { icon: 'sparkles', title, cls: 'ifocus-ai-btn', onClick });
}

/* A dot of a kind's colour before a name: "● Garden Shed". */
function chip(parent, { text, color, cls, title }) {
  const c = parent.createSpan('ifocus-chip' + (cls ? ' ' + cls : ''));
  const dot = c.createSpan('ifocus-chip-dot');
  if (color) dot.style.setProperty('--dot', color);
  c.createSpan({ cls: 'ifocus-chip-text', text });
  if (title) tip(c, title);
  return c;
}

/* An icon in a kind's colour: the type's own Lucide icon, or a dot. */
function typeIcon(parent, icon, color, cls) {
  const el = parent.createSpan('ifocus-type-icon' + (cls ? ' ' + cls : ''));
  if (color) el.style.setProperty('--type', color);
  if (icon) setIcon(el, icon); else el.addClass('is-dot');
  return el;
}

/* A row a click or Enter acts on, keyboard-reachable. */
function actionRow(parent, cls, onAct, label) {
  const row = parent.createDiv('ifocus-row' + (cls ? ' ' + cls : ''));
  row.setAttr('role', 'button');
  row.setAttr('tabindex', '0');
  if (label) srName(row, label);
  row.addEventListener('click', () => onAct());
  row.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    /* a button inside the row (the sparkle, Open) runs itself, not the row */
    if (e.target && e.target !== row) return;
    e.preventDefault();
    onAct();
  });
  return row;
}

/* Open a vault note in a new tab (or this one when `here`). */
function openPath(app, path, here) {
  const f = path ? app.vault.getAbstractFileByPath(path) : null;
  if (f instanceof TFile) { app.workspace.getLeaf(here ? false : 'tab').openFile(f); return true; }
  return false;
}

/* Open a vault note in the main area's current tab, as a link does (2.14.0): of the main area's tabs that can show
 * another note (not pinned, a navigable view: never Focus itself, `self`), the one used last; else a new tab. */
function openInMain(app, path, self) {
  const f = path ? app.vault.getAbstractFileByPath(path) : null;
  if (!(f instanceof TFile)) return false;
  const ws = app.workspace;
  let best = null;
  const can = (l) => (typeof l.canNavigate === 'function' ? l.canNavigate() : !(l.getViewState && l.getViewState().pinned));
  const each = typeof ws.iterateRootLeaves === 'function' ? (fn) => ws.iterateRootLeaves(fn) : (fn) => { const l = ws.getMostRecentLeaf && ws.getMostRecentLeaf(ws.rootSplit); if (l) fn(l); };
  each((l) => { if (l !== self && can(l) && (!best || (l.activeTime || 0) > (best.activeTime || 0))) best = l; });
  const leaf = best || ws.getLeaf('tab');
  /* in front: the tab comes forward in its group and takes the focus */
  leaf.openFile(f, { active: true });
  if (typeof ws.setActiveLeaf === 'function') ws.setActiveLeaf(leaf, { focus: true });
  return true;
}

/* Does a one-line, ellipsed title need its full text as a tooltip? Only when
 * the text is cut. Pure. */
function isTruncated(scrollWidth, clientWidth) { return scrollWidth > clientWidth + 1; }

/* A one-line title that shows its full text on hover only when it is cut
 * (the native title, so no aria-label tooltip covers the rows: R1). */
function rowTitle(parent, cls, text) {
  const el = parent.createDiv({ cls, text });
  el.addEventListener('mouseenter', () => {
    if (isTruncated(el.scrollWidth, el.clientWidth)) el.setAttr('title', text);
    else if (el.removeAttribute) el.removeAttribute('title');
  });
  return el;
}

/* Roving focus over a list of rows: Up, Down, Home, End. Returns the index
 * to move to, or -1 to stay. */
function listKeyTarget(key, index, count) {
  if (count <= 0) return -1;
  if (key === 'ArrowDown') return Math.min(count - 1, index + 1);
  if (key === 'ArrowUp') return Math.max(0, index - 1);
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  return -1;
}

module.exports = { openInMain, srName, tip, buttonName, button, aiName, aiButton, isTruncated, rowTitle, chip, typeIcon, actionRow, openPath, listKeyTarget };
};

/* ===== src/view.js ===== */
__focusModules["view"] = function (module, exports, require) {
/* THE FOCUS VIEW (2.5.0, INKLINERL): three views of one model in one shell.
 *
 * 4 Dec 2026: "currently confusing … might be much more straightforward". The Linear study's plan §4 gives
 * Today, Map and List one shell: the title with a "?" and Today · Map · List on the right (keys 1 2 3), one status
 * line, the filters (Map and List), the work in groups in order of urgency and a thin foot with the keys. 2.9.0
 * (ICOR-71): the shell takes the whole main area; the selected item shows in the right sidebar's Context tab (its
 * properties and its actions, select then act, src/context.js), no longer in a column of its own. Rows stay quiet. The
 * arrow keys walk the rows and cells (roving focus, one tab stop) and Context follows; a click or Space shows the item
 * in Context; Enter does the action that shows ↵ (open), a letter the action that shows it; Shift with 1 to 9 opens a
 * saved view.
 *   Today  "is everything under control?": your day, overdue, the Inbox, the projects that need you;
 *   Map    the life board: where attention went, by area of your life, and what got none;
 *   List   a table of what had your attention: saved views as tabs, groups, who, the last 7 days. */


const { ItemView, Notice, Modal, Setting, Menu, setIcon, Platform, Scope } = require('obsidian');
const S = require('./schema');
const W = require('./who');
const V = require('./views');
const A = require('./attention');
const B = require('./board');
const UI = require('./ui');
const { MapPanel, SHAPES, SHAPE_LABEL } = require('./map');
const { ListPanel } = require('./list');
const { TodayPanel } = require('./today');
const CX = require('./context');
const D = require('./dates');
const Words = require('./words');
const { KindPicker } = require('./kinds');
const { InboxPanel } = require('./intakepanel');
const I = require('./intake');

const VIEW_TYPE_FOCUS = 'icor-focus-view';
/* 2.8.0 (ICOR-67): the Inbox is a page of its own, with its own view type, so the App navigation highlights its row */
const VIEW_TYPE_INBOX = 'icor-focus-inbox';
const INBOX_TAB = { id: 'inbox', label: 'Inbox', key: '', title: 'Inbox' };
const TABS = [
  { id: 'today', label: 'Today', key: '1', title: 'Today' },
  { id: 'map', label: 'Map', key: '2', title: 'Map' },
  { id: 'list', label: 'List', key: '3', title: 'List' },
];

/* The page title: plain, the view's name (INKLINE's working page: the date is in the status line). Pure. */
function pageTitle(tab) {
  if (tab === 'inbox') return INBOX_TAB.title;
  const t = TABS.find((x) => x.id === tab) || TABS[0];
  return t.title;
}

/* What Enter (and a double click) does: the action that shows ↵, else the first. Pure. */
function primaryAction(sub) {
  const acts = (sub && sub.actions) || [];
  return acts.find((a) => a.key === '↵') || acts[0] || null;
}

/* The keys the foot shows (2.9.0, decision 6): "↑↓ move · ↵ open · ⌘⇧J details · 1–3 views", the same whatever is
   selected (the selected item's own keys are in Context, beside it). Each [caps, label]. Pure. */
function footHints(tab, mac = true) {
  return CX.footKeys(tab, mac);
}

/* Asks for a saved view's name. Enter saves, Escape closes. */
class NameModal extends Modal {
  constructor(app, { title, value, cta }, onDone) {
    super(app);
    this.opts = { title, value, cta };
    this.onDone = onDone;
  }
  onOpen() {
    this.titleEl.setText(this.opts.title);
    let value = this.opts.value || '';
    const submit = () => { const v = value.trim(); if (!v) return; this.close(); this.onDone(v); };
    new Setting(this.contentEl).setName('Name').addText((t) => {
      t.setValue(value).setPlaceholder('This week, my projects').onChange((v) => { value = v; });
      t.inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
      window.setTimeout(() => t.inputEl.focus(), 0);
    });
    const row = this.contentEl.createDiv('ifocus-modal-acts');
    UI.button(row, { text: 'Cancel', shortcut: 'esc', onClick: () => this.close() });
    UI.button(row, { text: this.opts.cta, key: '↵', onClick: submit });
  }
  onClose() { this.contentEl.empty(); }
}

/* The "?" beside the title: what the view is for and its keys, in one quiet sheet. */
const HELP = {
  today: 'Today answers one question: is everything under control? Your day comes first, then what is overdue, your Inbox and the projects that need you, most urgent first. Select a row to see why it is here and what you can do.',
  map: 'The Map shows what is closest to you right now. You are in the middle; what had your attention today sits next to you, this week further out, and what nothing touched drifts to the edge as a hollow ring. Each slice is an area of your life, an empty one has a dashed edge, and items in no area sit in Not connected. A bigger badge means more recorded activity, such as opens and mentions. It cannot measure hours or goal progress. The sparkle is work with the AI, a dashed ring the AI alone. Prefer a list? Choose Groups; Focus remembers it on this device.',
  inbox: 'The Inbox is everything still waiting to be processed: the files in your Inbox folder, a group for each folder in it, the lines of your daily notes not carried on yet, and the sources you have not read. Select a row to see what it is and what you can do with it; Nothing to do sets it aside here and never changes the note.',
  list: 'The List is a table of everything that had your attention: grouped by area of your life, with who did the work and how much attention each day had in the last week. Save the filters as a view; Shift and a number open it.',
};
const HELP_KEYS_INBOX = [['↑ ↓', 'move'], ['space', 'show it in Context'], ['↵', 'open'], ['⌘↵', 'open in a new tab'], ['T N S', 'carry a line on as a task, a note, a source'], ['F M P', 'turn into an object, move, process'], ['A', 'ask your AI'], ['X', 'nothing to do'], ['D', 'delete (Undo in the notice)'], ['R', 'the reading queue'], ['⌘⇧J', 'go to Context and back'], ['?', 'this sheet']];
const HELP_KEYS_MAP = [['1 2 3', 'Today, Map, List'], ['← ↑ ↓ →', 'the nearest item that way'], ['⌘↓ ⌘↑', 'the next or previous area'], ['Home', 'the most attended item'], ['space', 'show it in Context'], ['↵', 'open'], ['⌘↵', 'open in a new tab'], ['esc', 'close the card'], ['⌘⇧J', 'go to Context and back'], ['?', 'this sheet']];
const HELP_KEYS = [['1 2 3', 'Today, Map, List'], ['↑ ↓ ← →', 'move'], ['space', 'show it in Context'], ['↵', 'open'], ['⌘↵', 'open in a new tab'], ['T G A P', 'the actions Context shows'], ['⌘⇧J', 'go to Context and back'], ['⇧1–9', 'a saved view'], ['?', 'this sheet']];
class HelpModal extends Modal {
  constructor(app, tab) { super(app); this.tab = tab; }
  onOpen() {
    this.titleEl.setText(`${pageTitle(this.tab)}, explained`);
    this.contentEl.addClass('ifocus-help-sheet');
    this.contentEl.createEl('p', { text: HELP[this.tab] || HELP.today });
    const list = this.contentEl.createDiv('ifocus-help-keys');
    for (const [k, label] of (this.tab === 'inbox' ? HELP_KEYS_INBOX : this.tab === 'map' ? HELP_KEYS_MAP : HELP_KEYS)) {
      const r = list.createDiv('ifocus-help-key');
      r.createSpan({ text: label });
      r.createEl('kbd', { cls: 'ik-key ik-key--quiet', text: k });
    }
  }
  onClose() { this.contentEl.empty(); }
}

class FocusView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.tab = plugin.settings.view || 'today';
    this.model = { nodes: [], edges: [], windowDays: 7 };
    this.panels = {};
    this.dirty = true;
    this.seq = 0;
    this.kindState = { open: false, index: 0 };
    this.items = [];
    this.selected = {};
    /* 2.10.1: ⌘↵ on a row opens it in a new tab. Obsidian's own hotkey for ⌘↵ (open the link under the cursor in a new
       tab) is global and took the key before the view saw it; the view's scope comes first while Focus is in front, and
       passes the key on everywhere else (an input, a control). */
    if (typeof Scope === 'function') {
      this.scope = new Scope(this.app.scope);
      this.scope.register(['Mod'], 'Enter', (e) => {
        const t = e && e.target;
        if (!(t && t.classList && t.classList.contains('ifocus-item') && this.contentEl.contains(t))) return true;
        if (e.preventDefault) e.preventDefault();
        /* the focused item, which on the circle can differ from the selection (2.14.0) */
        const it = this.items.find((x) => x.el === t);
        if (it && it.id !== this.selected[this.tab]) this.select(it.id, false, true, 'arrow');
        this.openSelected(true);
        return false;
      });
    }
  }

  /* The views this tab switches between (the Inbox view has one, and no switch). */
  tabList() { return TABS; }

  getViewType() { return VIEW_TYPE_FOCUS; }
  getDisplayText() { return 'Focus'; }
  getIcon() { return 'focus'; }

  getState() { return Object.assign({}, super.getState ? super.getState() : {}, { tab: this.tab }); }
  async setState(state, result) {
    if (state && this.tabList().some((t) => t.id === state.tab)) this.setTab(state.tab, true);
    if (super.setState) await super.setState(state, result);
  }

  /* The filters shown: the member's own, with the range of a span of days when another plugin opened Focus on one
     (2.14.5, `span` as V.spanOf gives it, worked out for this moment so it holds over midnight). */
  get filters() {
    const f = this.savedFilters;
    const span = this.plugin.span ? V.spanOf(this.plugin.span, new Date()) : null;
    return span ? Object.assign(f, { range: span.range, span }) : f;
  }

  /* The member's own filters, as saved: what a change of filter starts from, so a span is never written. */
  get savedFilters() { return V.normaliseFilters(this.plugin.settings.filters); }

  async onOpen() {
    const root = this.contentEl;
    root.empty();
    root.addClass('ifocus-root');
    root.setAttr('data-ink-plugin', 'icor-for-life-focus');
    root.setAttr('tabindex', '-1');

    const shell = root.createDiv('ifocus-shell');
    const main = shell.createEl('section', { cls: 'ifocus-main' });
    const head = main.createDiv('ifocus-head');
    const top = head.createDiv('ifocus-top');
    this.titleEl = top.createEl('h1', { cls: 'ifocus-title' });
    const help = top.createEl('button', { cls: 'ifocus-help', text: '?' });
    UI.tip(help, 'What this view shows, and its keys (?)');
    this.registerDomEvent(help, 'click', () => new HelpModal(this.app, this.tab).open());
    this.tabEls = {};
    /* 2.11.0 (ICOR-70): Today · Map · List is the ICOR kit's one segmented control (kit 1.8.0): a tablist, a flat soft
       fill on the view you are on, 32 px (44 px on touch); 1 2 3 are quiet hints in the tooltip and aria-keyshortcuts,
       never digits glued to the words; ← → move and choose */
    this.tabSeg = this.tabList().length > 1 ? IcorKit.segmentedControl(top, {
      id: 'ifocus-views', label: 'Focus views', cls: 'ifocus-switch', value: this.tab,
      options: this.tabList().map((t) => ({ value: t.id, label: t.label, key: t.key, cls: 'ifocus-tab' })),
      onChange: (id) => this.setTab(id),
    }) : null;
    if (this.tabSeg) for (const b of this.tabSeg.el.querySelectorAll('.ifocus-tab')) this.tabEls[b.dataset.value] = b;
    this.statusEl = head.createDiv('ifocus-status');
    this.viewsBar = head.createDiv('ifocus-vtabs');
    this.controls = head.createDiv('ifocus-filters');
    this.body = main.createDiv('ifocus-body');
    const foot = main.createDiv('ifocus-foot');
    this.footKeys = foot.createDiv('ifocus-foot-keys');
    this.live = root.createDiv('ifocus-sr');
    this.live.setAttr('aria-live', 'polite');
    this.live.setAttr('aria-atomic', 'true');

    this.registerDomEvent(root, 'keydown', (e) => this.onKey(e));
    this.setTab(this.tab, true);
    this.refresh();
  }

  async onClose() {
    for (const p of Object.values(this.panels)) if (p && p.destroy) p.destroy();
    if (this.kindPicker) this.kindPicker.destroy();
  }

  onResize() { if (this.dirty) this.refresh(); }

  isVisible() {
    return !!(this.contentEl && this.contentEl.isConnected && this.contentEl.offsetParent !== null);
  }

  /* ---- switching ---- */

  setTab(id, quiet) {
    const list = this.tabList();
    if (!list.some((t) => t.id === id)) id = list[0].id;
    if (this.tab !== id && this.kindState) this.kindState.open = false;
    this.tab = id;
    if (id !== 'inbox' && this.plugin.settings.view !== id) { this.plugin.settings.view = id; this.plugin.saveSettings(); }
    if (!this.tabEls) return;
    if (this.tabSeg) this.tabSeg.set(id);
    for (const [k, p] of Object.entries(this.panels)) {
      if (p && p.root) p.root.toggleClass('is-hidden', k !== id);
      if (p && k !== id && typeof p.hidden === 'function') p.hidden();
    }
    this.contentEl.dataset.tab = id;
    this.app.workspace.trigger?.('icor-focus-tab-change');
    if (this.titleEl) this.titleEl.setText(pageTitle(id));
    if (!quiet) this.refresh();
  }

  isTyping(t) {
    return !!(t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable));
  }

  /* Keys on a control keep their own meaning (spec of 3 Dec): Enter on a button presses it. The view's keys act when
     the focus is on the work (a row, a cell) or on the view itself. */
  onKey(e) {
    const t = e.target;
    if (this.isTyping(t)) return;
    /* 2.10.0: ⌘↓ / ⌘↑ (Alt on Windows) go to the next or previous area on the circle */
    const panel = this.panels[this.tab];
    if ((e.metaKey || e.altKey) && !e.shiftKey && (e.key === 'ArrowDown' || e.key === 'ArrowUp') && panel && typeof panel.areaKey === 'function') {
      const onCtl = t && t !== this.contentEl && t.closest && !(t.classList && t.classList.contains('ifocus-item')) && t.closest('button, [role="tab"], a');
      const to = onCtl ? undefined : panel.areaKey(e.key === 'ArrowDown' ? 1 : -1);
      if (to !== undefined) { e.preventDefault(); if (to) this.select(to, true, false, 'arrow'); return; }
    }
    if (e.ctrlKey || e.altKey) return;
    const onItem = !!(t && t.classList && t.classList.contains('ifocus-item'));
    const onControl = !onItem && t && t !== this.contentEl && t.closest && t.closest('button, [role="tab"], a, .ifocus-kind-pop');
    /* the tab list: ← → between the three views are the kit's control's own (2.11.0) */
    if (e.metaKey) {
      /* the view's scope took ⌘↵ already (2.10.1): never open it twice */
      if (e.key === 'Enter' && onItem && !e.defaultPrevented) {
        e.preventDefault();
        const it = this.items.find((x) => x.el === t);
        if (it && it.id !== this.selected[this.tab]) this.select(it.id, false, true, 'arrow');
        this.openSelected(true);
      }
      return;
    }
    /* Esc: back to the selected row, from a control (never taken from a row: Obsidian's) */
    if (e.key === 'Escape' && !e.metaKey && !e.shiftKey) {
      if (panel && typeof panel.closeCard === 'function' && panel.closeCard()) { e.preventDefault(); return; }
      const sel = this.items.find((x) => x.id === this.selected[this.tab]);
      if (sel && t !== sel.el && sel.el.isConnected) { e.preventDefault(); sel.el.focus(); }
      return;
    }
    if (this.tab !== 'inbox' && !e.shiftKey && B.viewForDigit(e.key) && !onControl) { e.preventDefault(); this.setTab(B.viewForDigit(e.key)); this.focusSelection(); return; }
    if (e.shiftKey && /^Digit[1-9]$/.test(e.code || '') && this.tab !== 'today' && this.tab !== 'inbox') {
      const v = V.viewForKey(this.plugin.views || [], e.code.slice(5));
      if (v) { e.preventDefault(); this.applyView(v); return; }
    }
    if (e.key === '?' && !onControl) { e.preventDefault(); new HelpModal(this.app, this.tab).open(); return; }
    if (onControl) return;
    if (['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
      if (this.moveSelection(e.key)) e.preventDefault();
      return;
    }
    /* 2.14.0: on the circle the keys act on the item that has the keyboard's focus (which a quick click or a press
       dragged off a mark can leave apart from the selection), never on the selection from the view itself */
    const circle = this.tab === 'map' && this.panels.map && this.panels.map.circle;
    if (circle) {
      if (!onItem) return;
      const focused = this.items.find((x) => x.el === t);
      if (focused && focused.id !== this.selected[this.tab]) this.select(focused.id, false, true, 'arrow');
    }
    const sub = this.currentSubject();
    if (!sub) return;
    /* Space on a row: select it, so Context shows it (and opens, decision 5); Enter opens it (the action with ↵) */
    if (e.key === ' ' && onItem) {
      e.preventDefault();
      this.select(this.selected[this.tab], true, true, 'key');
      return;
    }
    if (e.key === 'Enter') {
      /* 2.14.0 (6 Dec: "the enter opens what is currently in the sidebar"): on the circle Enter opens only the
         item with the keyboard's focus (above), never the selection Context shows while the focus is elsewhere */
      e.preventDefault();
      const first = primaryAction(sub);
      if (first) first.run();
      return;
    }
    if (e.key.length === 1 && !e.shiftKey) {
      const a = (sub.actions || []).find((x) => x.key && x.key.length === 1 && x.key.toLowerCase() === e.key.toLowerCase());
      if (a) { e.preventDefault(); a.run(); }
    }
  }

  /* ---- selection: the rows and cells a panel registers ---- */

  resetItems() { this.items = []; }

  /* A row or cell the arrows walk and Context shows: one tab stop for the lot (roving tabindex). */
  addItem(el, subject) {
    const id = subject.id;
    el.addClass('ifocus-item');
    el.setAttr('tabindex', '-1');
    el.setAttr('role', 'option');
    el.setAttr('aria-selected', 'false');
    el.dataset.id = id;
    if (subject.label) UI.srName(el, subject.label);
    this.items.push({ id, el, subject });
    el.addEventListener('click', (e) => {
      /* ⌘-click on a Mac, Ctrl-click elsewhere: a new tab */
      if ((Platform && Platform.isMacOS === false ? e.ctrlKey : e.metaKey) && subject.actions && subject.actions[0]) { this.select(id, true); this.openSelected(true); return; }
      /* a click or a tap selects: Context shows it and opens (on a phone the item's own page, src/context.js) */
      this.select(id, true, false, 'click');
    });
    el.addEventListener('dblclick', () => { const f = primaryAction(subject); if (f) f.run(); });
    /* 3.0.2: a row with properties to change (a task's Status, Due, Project; a project's Status) has them in its menu
       too, by right-click or a long press, so they change from Home as well as from Context */
    if ((subject.actions || []).some((a) => a.prop)) {
      el.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        this.select(id, true, false, 'arrow');
        this.rowMenu(subject, { x: e.clientX, y: e.clientY });
      });
    }
    return el;
  }

  /* The row's menu (3.0.2): the property pickers first, then the rest of what it can do, each with its key. A picker
     opens where the menu was. */
  rowMenu(subject, pos) {
    const menu = new Menu();
    const acts = subject.actions || [];
    const props = acts.filter((a) => a.prop);
    const rest = acts.filter((a) => !a.prop && a.id !== 'next');
    const item = (a) => menu.addItem((mi) => {
      mi.setTitle(a.label + (a.prop ? '…' : '')).setIcon(a.icon || 'arrow-right').onClick(() => (a.prop ? a.run(pos) : a.run()));
      const dom = mi.dom || mi.domEl;
      if (a.key && dom && dom.ownerDocument) {
        const k = dom.ownerDocument.createElement('span');
        k.className = 'ik-key ik-key--quiet ifocus-menu-cap';
        k.setAttribute('aria-hidden', 'true');
        k.textContent = a.key;
        dom.appendChild(k);
      }
    });
    props.forEach(item);
    if (props.length && rest.length) menu.addSeparator();
    rest.forEach(item);
    menu.showAtPosition(pos);
    return menu;
  }

  /* After a panel drew: keep the selection when its item is still there, else the one now in its place (the next one
     after it left, as a project does when it gets its next task), else the first. A list view always has a selection
     while it has items, so Context always has something to say. */
  settleSelection() {
    const want = this.selected[this.tab];
    const has = this.items.find((x) => x.id === want);
    const at = Math.min(Math.max(0, (this.selectedAt && this.selectedAt[this.tab]) || 0), this.items.length - 1);
    const next = has ? want : (this.items[at] && this.items[at].id);
    this.select(next, !!this.keepFocus, true, 'settle');
    this.keepFocus = false;
  }

  /* `how`: 'click', 'key' (Space), 'arrow' or 'settle', for Context (src/context.js selectionDecision). */
  select(id, focus, quiet, how) {
    const it = this.items.find((x) => x.id === id) || null;
    for (const x of this.items) {
      if (x === it) continue;
      x.el.removeClass('is-sel');
      x.el.setAttr('aria-selected', 'false');
      x.el.setAttr('tabindex', '-1');
    }
    this.selected[this.tab] = it ? it.id : null;
    if (!this.selectedAt) this.selectedAt = {};
    if (it) this.selectedAt[this.tab] = this.items.indexOf(it);
    if (it) {
      it.el.addClass('is-sel');
      it.el.setAttr('aria-selected', 'true');
      it.el.setAttr('tabindex', '0');
      if (focus) it.el.focus();
      if (!quiet) {
        const p = this.panels[this.tab];
        const live = p && typeof p.liveText === 'function' ? p.liveText(it) : null;
        this.live.setText(live || `${it.subject.title}, ${it.subject.kindLine || ''}. ${this.items.indexOf(it) + 1} of ${this.items.length}.`);
      }
    }
    /* 2.10.0: the circular Map places its names again and lights the selection's sector */
    const panel = this.panels[this.tab];
    if (panel && typeof panel.onSelected === 'function') panel.onSelected(it);
    this.renderFoot();
    if (this.plugin.context) this.plugin.context.selected(this, it ? it.subject : null, how || 'settle');
  }

  currentSubject() {
    const it = this.items.find((x) => x.id === this.selected[this.tab]);
    return it ? it.subject : null;
  }

  focusSelection() {
    const it = this.items.find((x) => x.id === this.selected[this.tab]);
    if (it && it.el.isConnected) it.el.focus();
  }

  moveSelection(key) {
    /* 2.10.0: on the circle the arrows go to the nearest item in that direction (src/radial-layout.js nearestIn) */
    const panel = this.panels[this.tab];
    const goTo = panel && typeof panel.moveKey === 'function' ? panel.moveKey(key) : undefined;
    if (goTo !== undefined) {
      if (goTo) this.select(goTo, true, false, 'arrow');
      return true;
    }
    const shown = this.items.filter((x) => x.el.isConnected && x.el.offsetParent !== null);
    if (!shown.length) return false;
    const rects = shown.map((x) => x.el.getBoundingClientRect());
    const i = shown.findIndex((x) => x.id === this.selected[this.tab]);
    const to = B.moveTarget(rects, i, key);
    if (to < 0) return i >= 0;
    this.select(shown[to].id, true, false, 'arrow');
    if (shown[to].el.scrollIntoView) shown[to].el.scrollIntoView({ block: 'nearest' });
    return true;
  }

  openSelected(newTab) {
    const sub = this.currentSubject();
    if (!sub) return;
    if (newTab && sub.path) { this.openNote(sub.path, false); return; }
    const first = primaryAction(sub);
    if (first) first.run();
  }

  /* The foot: the view's keys only (the selection is in Context, never named twice). */
  renderFoot() {
    const circle = this.tab === 'map' && !!(this.panels.map && this.panels.map.circle);
    const shown = this.tab + (circle ? ':circle' : '');
    if (this.footShown === shown) return;
    this.footShown = shown;
    this.footKeys.empty();
    const mac = !Platform || Platform.isMacOS !== false;
    for (const [caps, label] of footHints(circle ? 'map-circle' : this.tab, mac)) {
      const h = this.footKeys.createSpan('ifocus-hint');
      for (const part of caps) {
        if (part === '–') h.createSpan({ cls: 'ifocus-hint-dash', text: '–' });
        else h.createEl('kbd', { cls: 'ik-key ik-key--quiet', text: part });
      }
      h.createSpan({ cls: 'ifocus-hint-label', text: label });
    }
  }

  /* Seven small bars, oldest first: how much attention each day had (the Map's and the List's "Last 7 days", drawn in
     Context). Plain DOM: Context draws outside this view. */
  bars(parent, values) {
    const doc = parent.ownerDocument;
    const strip = doc.createElement('span');
    strip.className = 'ifocus-bars';
    strip.setAttribute('aria-hidden', 'true');
    for (const v of values) {
      const b = doc.createElement('span');
      b.className = 'ifocus-bar' + (v ? '' : ' is-zero');
      if (v) b.style.setProperty('--h', String(Math.max(0.25, v)));
      strip.appendChild(b);
    }
    parent.appendChild(strip);
    return strip;
  }

  /* ---- the data ---- */

  /* 2.16.0 (ICOR-83): the draw in flight is kept (`inflight`), so opening Focus waits for the one its onOpen began
     instead of working everything out twice. */
  refresh() {
    const run = this.refreshNow();
    this.inflight = run;
    const done = () => { if (this.inflight === run) this.inflight = null; };
    run.then(done, done);
    return run;
  }

  async refreshNow() {
    if (!this.isVisible() && this.contentEl.isConnected === false) return;
    const my = ++this.seq;
    this.lead = undefined;
    const f = this.filters;
    const range = this.tab === 'today' ? 7 : f.range;
    let result;
    try {
      result = await this.plugin.compute(range, this.tab === 'today' ? null : f.span);
    } catch (err) {
      console.warn('ICOR Focus: could not read the vault', err);
      return;
    }
    if (my !== this.seq) return;
    /* the keyboard keeps its place: when the focus was in the view, the selection takes it back after the redraw */
    const doc = this.contentEl.doc || document;
    this.keepFocus = this.contentEl.contains(doc.activeElement) || (doc.activeElement === doc.body && this.app.workspace.activeLeaf === this.leaf);
    this.dirty = false;
    this.model = result.model;
    this.aiWork = result.aiWork;
    this.renderHeader();
    if (this.tab === 'today') await this.renderToday(my);
    else if (this.tab === 'map') this.renderMap();
    else this.renderList();
  }

  /* The model's nodes for some filters, ranked. */
  rankedFor(filters) {
    return A.rankNodes(V.applyFilters(this.model.nodes, filters, this.plugin.schema || null));
  }

  setStatus(parts) {
    this.statusEl.empty();
    for (const p of parts) {
      if (p.sep) this.statusEl.createSpan({ cls: 'ifocus-status-sep', text: ' · ' });
      if (p.strong) this.statusEl.createSpan({ cls: 'ifocus-status-num', text: p.strong });
      if (p.marker) { const m = this.statusEl.createSpan('ifocus-marker-dot'); m.setAttr('aria-hidden', 'true'); }
      if (p.link) {
        const a = this.statusEl.createEl('button', { cls: 'ifocus-status-link', text: p.text });
        a.addEventListener('click', p.link);
      } else if (p.text) this.statusEl.createSpan({ text: p.text });
    }
  }

  renderHeader() {
    const f = this.filters;
    if (this.titleEl) this.titleEl.setText(pageTitle(this.tab));
    if (this.kindPicker) { this.kindPicker.destroy(); this.kindPicker = null; }
    this.controls.empty();
    this.viewsBar.empty();
    const onMapOrList = this.tab === 'map' || this.tab === 'list';
    this.controls.toggleClass('is-hidden', !onMapOrList);
    this.viewsBar.toggleClass('is-hidden', this.tab !== 'list');
    if (!onMapOrList) return;

    if (this.tab === 'list') this.renderViewTabs(f);

    if (this.tab === 'map') {
      /* who did the work: a segmented control, ← → inside it */
      /* 2.11.0: the kit's one segmented control, a radiogroup; a redraw after an arrow keeps the focus on it */
      IcorKit.segmentedControl(this.controls, {
        id: 'ifocus-who', label: 'Who did the work', role: 'radiogroup', cls: 'ifocus-who-seg', value: f.who,
        options: W.WHO_FILTERS.map((w) => ({ value: w, label: W.WHO_LABEL[w] })),
        onChange: (w) => this.setFilters({ who: w }),
      });
    } else {
      this.menuButton(this.controls, { icon: 'users', text: `Who: ${W.WHO_LABEL[f.who]}`, items: W.WHO_FILTERS.map((w) => ({ title: W.WHO_LABEL[w], checked: f.who === w, run: () => this.setFilters({ who: w }) })) });
    }
    if (f.span) this.spanControl(this.controls, f.span);
    else this.menuButton(this.controls, { icon: 'calendar', text: V.RANGE_LABEL[f.range], items: V.RANGES.map((r) => ({ title: V.RANGE_LABEL[r], checked: f.range === r, run: () => this.setFilters({ range: r }) })) });
    /* the kinds: one control (review #17) */
    this.kindPicker = new KindPicker(this.kindHost(), this.controls, this.kindState);
    /* 2.10.0: the Map's shape, Circle · Groups, remembered per device; hidden under 560 px, where there is no circle */
    if (this.tab === 'map') this.shapeControl(this.controls);
    if (this.tab === 'list') {
      this.controls.createDiv('ifocus-filters-gap');
      this.menuButton(this.controls, {
        icon: 'list', text: `Group: ${V.GROUP_LABEL[f.groupBy]} · Order: attention`, cls: 'is-end',
        items: V.GROUPS.map((g) => ({ title: g === 'none' ? 'No groups' : V.GROUP_LABEL[g], checked: f.groupBy === g, run: () => this.setFilters({ groupBy: g }) })),
      });
    }
  }

  /* The range control on a span of days (2.14.5): the span's days ("Mon 30 Nov – Sun 6 Dec") with the usual ranges
     in its menu, and beside it one click back to the member's own range, which the span never changed. */
  spanControl(parent, span) {
    const own = this.savedFilters.range;
    const back = `Back to ${V.RANGE_LABEL[own] === 'Today' ? 'today' : V.RANGE_LABEL[own]}`;
    const group = parent.createDiv('ifocus-span');
    this.menuButton(group, {
      icon: 'calendar', text: span.label, cls: 'ifocus-span-range',
      items: [{ title: span.label, checked: true, run: () => {} }].concat(V.RANGES.map((r) => ({ title: V.RANGE_LABEL[r], checked: false, run: () => this.setFilters({ range: r }) }))),
    });
    const x = UI.tip(group.createEl('button', { cls: 'ifocus-fbtn ifocus-span-back' }), back);
    const i = x.createSpan('ifocus-fbtn-icon');
    setIcon(i, 'x');
    i.setAttr('aria-hidden', 'true');
    this.registerDomEvent(x, 'click', (e) => { e.stopPropagation(); this.setFilters({ range: own }); });
    return group;
  }

  /* Circle · Groups on the Map (2.10.0). */
  shapeControl(parent) {
    parent.createDiv('ifocus-filters-gap');
    const map = this.panel('map');
    const on = map.shape();
    /* 2.11.0: the kit's one segmented control, a radiogroup with its icons */
    return IcorKit.segmentedControl(parent, {
      id: 'ifocus-shape', label: 'Shape of the map', role: 'radiogroup', cls: 'ifocus-shape-seg', value: on,
      options: SHAPES.map((v) => ({ value: v, label: SHAPE_LABEL[v], icon: v === 'circle' ? 'circle-dot' : 'rows-3' })),
      onChange: (v) => { if (map.shape() === v) return; map.setShape(v); this.refresh(); },
    }).el;
  }

  /* A quiet button that opens a dense menu of choices, the chosen one ticked. */
  menuButton(parent, { icon, text, items, cls }) {
    const b = parent.createEl('button', { cls: 'ifocus-fbtn' + (cls ? ' ' + cls : '') });
    if (icon) { const i = b.createSpan('ifocus-fbtn-icon'); setIcon(i, icon); i.setAttr('aria-hidden', 'true'); }
    b.createSpan({ cls: 'ifocus-fbtn-text', text });
    b.setAttr('aria-haspopup', 'menu');
    this.registerDomEvent(b, 'click', (e) => {
      e.stopPropagation();
      const menu = new Menu();
      for (const it of items) menu.addItem((m) => { m.setTitle(it.title).onClick(it.run); if (m.setChecked) m.setChecked(!!it.checked); });
      const r = b.getBoundingClientRect();
      menu.showAtPosition({ x: r.left, y: r.bottom + 4 });
    });
    return b;
  }

  /* The saved views as quiet tabs above the List: All, each view, + (Shift and 1 to 9 open a view). */
  renderViewTabs(f) {
    const views = this.plugin.views || [];
    const vt = this.viewsBar;
    vt.setAttr('role', 'tablist');
    UI.srName(vt, 'Saved views', vt);
    /* a span of days is no saved view's range (2.14.5) */
    const matching = f.span ? null : views.find((v) => V.sameFilters(v.filters, f));
    const tab = (name, on, run, extra) => {
      const b = vt.createEl('button', { cls: 'ifocus-vtab' + (on ? ' is-on' : ''), text: name });
      b.setAttr('role', 'tab');
      b.setAttr('aria-selected', String(on));
      if (extra) extra(b);
      this.registerDomEvent(b, 'click', run);
      return b;
    };
    tab('All', !matching, () => this.setFilters({ who: 'all', types: [], myLife: false, activeOnly: false }));
    views.forEach((v, i) => tab(v.name, matching === v, () => this.applyView(v), (b) => {
      b.setAttr('aria-keyshortcuts', `Shift+${i + 1}`);
      UI.tip(b, `${v.name} (⇧${i + 1}). Right-click to delete.`);
      this.registerDomEvent(b, 'contextmenu', (e) => {
        e.preventDefault();
        const menu = new Menu();
        menu.addItem((m) => m.setTitle('Delete this view').setIcon('trash-2').onClick(() => this.deleteView(v)));
        menu.showAtMouseEvent(e);
      });
    }));
    if (views.length < V.MAX_VIEWS) {
      const add = vt.createEl('button', { cls: 'ifocus-vtab is-add' });
      setIcon(add, 'plus');
      UI.tip(add, 'Save these filters as a view');
      this.registerDomEvent(add, 'click', () => this.saveView());
    }
  }

  /* What the Kind control needs of the view. */
  kindHost() {
    return {
      schema: this.plugin.schema || null,
      filters: this.filters,
      presentKinds: () => this.model.nodes.map((n) => n.type),
      colourOf: (t) => this.colourOf(t),
      setFilters: (patch) => this.setFilters(patch),
    };
  }

  /* The lead bot's name, for "Ask Holista". */
  leadName() {
    if (this.lead === undefined) this.lead = this.plugin.leadName ? this.plugin.leadName() : null;
    return this.lead;
  }

  /* A change of range leaves a span of days (2.14.5); any other filter keeps it. */
  async setFilters(patch) {
    if (patch && 'range' in patch) this.plugin.span = null;
    const next = V.normaliseFilters(Object.assign({}, this.savedFilters, patch));
    this.plugin.settings.filters = next;
    this.plugin.settings.windowDays = next.range;
    await this.plugin.saveSettings();
    await this.refresh();
  }

  async applyView(v, tab) {
    this.plugin.span = null;
    this.plugin.settings.filters = V.normaliseFilters(v.filters);
    this.plugin.settings.windowDays = this.plugin.settings.filters.range;
    await this.plugin.saveSettings();
    if (tab) this.setTab(tab, true);
    this.refresh();
  }

  saveView() {
    new NameModal(this.app, { title: 'Save this view', value: '', cta: 'Save' }, async (name) => {
      const res = V.addView(this.plugin.views || [], name, this.savedFilters);
      if (res.error) { new Notice(res.error); return; }
      await this.plugin.setViews(res.views);
      new Notice(`Saved the view “${res.view.name}”. Shift and ${res.views.indexOf(res.view) + 1} open it.`);
    }).open();
  }

  async deleteView(v) {
    await this.plugin.setViews(V.removeView(this.plugin.views || [], v.id));
    new Notice(`Deleted the view “${v.name}”.`);
  }

  async toggleViewPin(id) {
    await this.plugin.setViews(V.togglePin(this.plugin.views || [], id));
  }

  showWho(who) {
    this.plugin.settings.filters = V.normaliseFilters(Object.assign({}, this.savedFilters, { who }));
    this.plugin.saveSettings();
    this.setTab('list');
  }

  /* ---- the panels ---- */

  panel(id) {
    if (!this.panels[id]) {
      if (id === 'today') this.panels.today = new TodayPanel(this, this.body);
      if (id === 'map') this.panels.map = new MapPanel(this, this.body);
      if (id === 'list') this.panels.list = new ListPanel(this, this.body);
      if (id === 'inbox') this.panels.inbox = new InboxPanel(this, this.body);
    }
    for (const [k, p] of Object.entries(this.panels)) if (p && p.root) p.root.toggleClass('is-hidden', k !== this.tab);
    return this.panels[id];
  }

  async renderToday(my) {
    const data = await this.plugin.gatherToday(this.model, this.aiWork);
    if (my !== this.seq) return;
    this.resetItems();
    this.setStatus(B.todayStatus(data).map((p, i) => Object.assign({ sep: i > 0 }, p)));
    this.panel('today').render(data);
    this.settleSelection();
  }

  /* The areas of life (every Key Element in the vault) with their goals and projects, for the Map and the List. */
  lifeAreas() {
    return this.plugin.lifeAreas ? this.plugin.lifeAreas() : [];
  }

  renderMap() {
    const f = this.filters;
    const shown = V.applyFilters(this.model.nodes, f, this.plugin.schema || null);
    const all = V.applyFilters(this.model.nodes, Object.assign({}, f, { who: 'all' }), this.plugin.schema || null);
    this.resetItems();
    const drift = this.plugin.driftItems ? this.plugin.driftItems() : [];
    this.panel('map').render({ nodes: shown, allWho: all, filters: f, areas: this.lifeAreas(), drift, emptyText: Words.emptyLine(f, this.leadName()) });
    this.settleSelection();
  }

  renderList() {
    const f = this.filters;
    const ranked = this.rankedFor(f);
    this.resetItems();
    const days = f.span ? f.span.when : f.range === 0 ? 'today' : `in the last ${f.range} days`;
    this.panel('list').render(ranked, f, Words.emptyLine(f, this.leadName()), this.lifeAreas());
    const none = this.panels.list.zeroCount || 0;
    this.setStatus([
      { strong: String(ranked.length), text: ` ${ranked.length === 1 ? 'item' : 'items'} had your attention ${days}` },
    ].concat(none ? [{ sep: true, strong: String(none), text: none === 1 ? ' area got none' : ' areas got none' }] : []));
    this.settleSelection();
  }

  /* ---- what the panels ask of the view ---- */

  cssVar(name, fallback) {
    const v = getComputedStyle(this.contentEl).getPropertyValue(name).trim();
    return v || fallback;
  }

  /* A kind's colour from the schema, for this theme; worked out once per schema and theme. */
  colourOf(type) {
    const doc = (this.contentEl && this.contentEl.ownerDocument) || document;
    const dark = doc.body.classList.contains('theme-dark');
    const schema = this.plugin.schema;
    if (!this.colours || this.colours.dark !== dark || this.colours.schema !== schema) this.colours = { dark, schema, by: {} };
    const by = this.colours.by;
    if (!(type in by)) by[type] = S.shownColour(S.classColour(schema, type), dark, (n) => this.cssVar(n, ''));
    return by[type];
  }

  /* The ICOR kit's type badge (the 3 Dec measurements): the type's icon in its colour on a 16 % tint. A daily note
     takes its own icon (S.rowIconOf). `state`: 'lit', 'quiet' or null. */
  badge(parent, type, size, state, path, more) {
    const schema = this.plugin.schema || null;
    const ic = S.rowIconOf(schema, type, path || null);
    const opts = { size: size || 28, state: state || undefined, icon: (more && more.icon) || ic.icon || undefined, cls: 'ifocus-badge' };
    if (more && more.label === false) opts.label = false;
    const kitSchema = this.plugin.kit && this.plugin.kit.schema ? this.plugin.kit.schema() : null;
    if (kitSchema) opts.schema = kitSchema;
    else opts.app = this.app;
    const b = IcorKit.typeBadge(parent, Object.assign(opts, { type: ic.colourType == null ? '' : (ic.colourType || type || '') }));
    if (!b.getAttribute('aria-label') && type && !(more && more.label === false)) b.setAttribute('title', S.labelOf(schema, type));
    return b;
  }

  nameOf(path) { return this.plugin.displayNameOf(path); }

  typeOfPath(path) { return S.typeOfNote(this.plugin.frontmatterOfPath(path)); }

  openNote(path, here) { return UI.openPath(this.app, path, here); }

  /* The main area's current tab, as a link does (the circle's click, 2.14.0). */
  openInMain(path) { return UI.openInMain(this.app, path, this.leaf); }

  openProject(path) { return this.plugin.openProject(path); }

  hasCommand(id) { return this.plugin.hasCommand(id); }

  runCommand(id) { return this.plugin.runCommand(id); }

  runPlanner(cmd) { return this.plugin.runCommand('icor-for-life-planner:' + cmd); }

  openWithAi(prompt, notes) { return this.plugin.openWithAi(prompt, notes); }

  newJournalEntry(prompt) { return this.plugin.newJournalEntry(prompt); }

  /* The last line of a note with words in it, for Context ("Last line: …"). */
  async lastLineOf(path) { return this.plugin.lastLineOf ? this.plugin.lastLineOf(path) : null; }

  dayWord(idx) { return B.dayWord(idx, new Date()); }

  todayKey() { return D.todayKey(); }
}

/* THE INBOX VIEW (2.8.0, ICOR-67): Focus's shell (the title, the status line, the groups, the foot, the keys; the
 * selected item in Context since 2.9.0) on one view, the Inbox, with a view type of its own. It reads only what waits (no attention model), so it
 * opens at once. */
class FocusInboxView extends FocusView {
  constructor(leaf, plugin) {
    super(leaf, plugin);
    this.tab = 'inbox';
  }

  tabList() { return [INBOX_TAB]; }
  getViewType() { return VIEW_TYPE_INBOX; }
  getDisplayText() { return 'Inbox'; }
  getIcon() { return 'inbox'; }

  async refresh() {
    if (!this.contentEl || this.contentEl.isConnected === false) return;
    const my = ++this.seq;
    this.lead = undefined;
    let data;
    try { data = await this.plugin.inboxPage(); } catch (err) { console.warn('ICOR Focus: could not read the Inbox', err); return; }
    if (my !== this.seq) return;
    const doc = this.contentEl.doc || document;
    this.keepFocus = this.contentEl.contains(doc.activeElement) || (doc.activeElement === doc.body && this.app.workspace.activeLeaf === this.leaf);
    this.dirty = false;
    this.data = data;
    this.renderHeader();
    this.resetItems();
    this.setStatus(I.statusParts({ waiting: data.waitingCount, lines: data.lines.length, sources: data.sources.length }));
    this.panel('inbox').render(data);
    this.settleSelection();
  }

  /* The daily note at the line, the cursor at its end, where the person carries it on (the side's Open at line). */
  openLine(l) {
    const file = this.data && this.data.dailyFiles ? this.data.dailyFiles.get(l.day) : null;
    return this.plugin.openAtLine(file ? file.path : null, l.line);
  }

  async carryLine(l, tag) {
    const file = this.data && this.data.dailyFiles ? this.data.dailyFiles.get(l.day) : null;
    return this.plugin.carryLine(file ? file.path : null, l.line, l.text, tag);
  }

  /* Nothing to do on a daily line: the same mark as the daily page's To process (data.json, never the note). */
  async setAsideLine(l) {
    await this.plugin.setAsideLine(l.day, l.text);
    this.plugin.undoNotice('Nothing to do: set aside.', () => this.plugin.bringBackLine(l.day, l.text));
  }

  /* Delete on a file (3.0.3): to the vault's trash folder at once, no dialog; Undo in the notice puts it back. */
  async deleteFile(path, name) {
    const to = await this.plugin.trashInboxFile(path);
    if (!to) { new Notice(`${name} could not be deleted.`); return; }
    this.plugin.undoNotice(`Deleted ${name}.`, () => this.plugin.restoreInboxFile(to, path));
  }

  /* Nothing to do on a file: kept in data.json by its path, never in the note; Undo in the notice. */
  async setAsideFile(path, name) {
    await this.plugin.setAsideFile(path);
    this.plugin.undoNotice(`Set aside ${name}.`, () => this.plugin.bringBackFile(path));
  }
}

module.exports = { FocusView, FocusInboxView, VIEW_TYPE_FOCUS, VIEW_TYPE_INBOX, INBOX_TAB, TABS, NameModal, HelpModal, pageTitle, footHints, primaryAction };
};

/* ===== src/views.js ===== */
__focusModules["views"] = function (module, exports, require) {
/* FILTERS AND SAVED VIEWS (2.0.0; kept in the settings since 2.1.0).
 *
 * One set of filters drives the map and the list: the kinds shown (none
 * chosen = all), who did the work, the range in days, "started projects
 * only", and for the list how it is grouped. A saved view is a name and those
 * filters; it shows as a tab over the list, 1 to 9 switch to it, and it can
 * be pinned to Today. The views live in the plugin's own settings (data.json,
 * `views`), which Obsidian Sync carries with "community plugin settings".
 * Up to 2.0.0 they were in .icor-for-life/icor-for-life-focus/views.json, a
 * dot folder Sync leaves out; that file is read once (readOldViews) and never
 * written again. Pure apart from that read. */


const S = require('./schema');
const W = require('./who');
const D = require('./dates');
const { ATTENTION_DIR } = require('./attention');

/* where 2.0.0 kept the views: read once, to move them into the settings */
const OLD_VIEWS_PATH = ATTENTION_DIR + '/views.json';
const VIEWS_SCHEMA = 1;
const RANGES = [0, 7, 14, 30, 90];
const RANGE_LABEL = { 0: 'Today', 7: '7 days', 14: '14 days', 30: '30 days', 90: 'Quarter' };
const GROUPS = ['none', 'type', 'keyElement', 'goal', 'project'];
const GROUP_LABEL = { none: 'No groups', type: 'Kind', keyElement: 'Key Element', goal: 'Goal', project: 'Project' };
const MAX_VIEWS = 9;

const DEFAULT_FILTERS = Object.freeze({ types: [], who: 'all', range: 7, activeOnly: false, groupBy: 'keyElement', myLife: false });

function clampRange(v) {
  const n = Math.round(Number(v));
  if (!Number.isFinite(n) || n < 0) return DEFAULT_FILTERS.range;
  return RANGES.includes(n) ? n : RANGES.reduce((best, r) => (Math.abs(r - n) < Math.abs(best - n) ? r : best), RANGES[1]);
}

/* Any filters as read from a file or a setting, made safe. */
function normaliseFilters(f) {
  const x = f && typeof f === 'object' ? f : {};
  return {
    types: Array.isArray(x.types) ? [...new Set(x.types.filter((t) => typeof t === 'string'))] : [],
    who: W.WHO_FILTERS.includes(x.who) ? x.who : 'all',
    range: x.range == null ? DEFAULT_FILTERS.range : clampRange(x.range),
    activeOnly: x.activeOnly === true,
    groupBy: GROUPS.includes(x.groupBy) ? x.groupBy : 'keyElement',
    myLife: x.myLife === true,
  };
}

function slug(name) {
  return String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'view';
}

function normaliseView(v, taken) {
  if (!v || typeof v !== 'object') return null;
  const name = typeof v.name === 'string' ? v.name.trim().slice(0, 60) : '';
  if (!name) return null;
  let id = typeof v.id === 'string' && v.id.trim() ? v.id.trim() : slug(name);
  for (let i = 2; taken && taken.has(id); i++) id = `${slug(name)}-${i}`;
  if (taken) taken.add(id);
  return { id, name, filters: normaliseFilters(v.filters), pinned: v.pinned === true };
}

/* The saved views, made safe: at most nine views, each with a unique id and name. */
function normaliseViews(json) {
  const list = json && typeof json === 'object' && Array.isArray(json.views) ? json.views : [];
  const ids = new Set();
  const names = new Set();
  const views = [];
  for (const raw of list) {
    const v = normaliseView(raw, ids);
    if (!v || names.has(v.name.toLowerCase())) continue;
    names.add(v.name.toLowerCase());
    views.push(v);
    if (views.length >= MAX_VIEWS) break;
  }
  return { schema: VIEWS_SCHEMA, views };
}

/* The two views a member starts with (the plan's examples). */
function defaultViews() {
  return normaliseViews({
    views: [
      { name: 'This week, my projects', filters: { types: [S.T.project], who: 'me', range: 7 } },
      { name: 'Work with AI', filters: { who: 'together', range: 7 } },
    ],
  }).views;
}

/* Add a view from the current filters. A name already there is replaced. */
function addView(views, name, filters) {
  const clean = String(name || '').trim().slice(0, 60);
  if (!clean) return { views, error: 'Give the view a name.' };
  const rest = views.filter((v) => v.name.toLowerCase() !== clean.toLowerCase());
  if (rest.length >= MAX_VIEWS) return { views, error: 'Nine saved views is the most. Delete one first.' };
  const ids = new Set(rest.map((v) => v.id));
  const v = normaliseView({ name: clean, filters }, ids);
  return { views: [...rest, v], view: v };
}

function removeView(views, id) { return views.filter((v) => v.id !== id); }

function togglePin(views, id) { return views.map((v) => (v.id === id ? Object.assign({}, v, { pinned: !v.pinned }) : v)); }

/* Whether two filters show the same thing (which tab is the current one). */
function sameFilters(a, b) {
  const x = normaliseFilters(a), y = normaliseFilters(b);
  return x.who === y.who && x.range === y.range && x.activeOnly === y.activeOnly && x.groupBy === y.groupBy
    && x.myLife === y.myLife && x.types.slice().sort().join('|') === y.types.slice().sort().join('|');
}

/* The saved view a digit key (1 to 9) switches to, or null. */
function viewForKey(views, key) {
  if (!/^[1-9]$/.test(String(key))) return null;
  return views[Number(key) - 1] || null;
}

/* The nodes the filters let through. A kind matches its own chip and the
 * chips of the kinds it is a kind of. A span of days (2.14.5) keeps its own range, never rounded to one of RANGES. */
function applyFilters(nodes, filters, schema) {
  const f = normaliseFilters(filters);
  const oldest = filters && filters.span ? filters.span.range : f.range;
  const wanted = new Set(f.types);
  return nodes.filter((n) => {
    if (n.lastDay > oldest) return false;
    if (wanted.size && !S.lineageOf(schema, n.type || '').some((t) => wanted.has(t)) && !(wanted.has('') && !n.type)) return false;
    if (f.myLife && !n.entity) return false;
    if (!W.matchWho(f.who, n.who)) return false;
    if (f.activeOnly && n.status && n.status !== S.PROJECT_STATUS.active) return false;
    return true;
  });
}

/* The list, grouped. Each group keeps the ranking inside it, and the groups
 * come in the order of their best row. `nameOf(path)` names a Key Element,
 * goal or project; `labelOf(type)` names a kind. */
function groupNodes(ranked, groupBy, { nameOf, labelOf } = {}) {
  if (!groupBy || groupBy === 'none') return [{ key: '', label: '', nodes: ranked.slice() }];
  const field = { keyElement: 'keyElements', goal: 'goals', project: 'projects' }[groupBy];
  const none = { keyElement: 'No Key Element', goal: 'No goal', project: 'No project' }[groupBy];
  const groups = new Map();
  for (const n of ranked) {
    let key, label;
    if (groupBy === 'type') { key = n.type || ''; label = labelOf ? labelOf(n.type) : (n.type || 'Other notes'); }
    else {
      const p = (n[field] || [])[0] || null;
      key = p || '';
      label = p ? (nameOf ? nameOf(p) : p) : none;
    }
    if (!groups.has(key)) groups.set(key, { key, label, nodes: [] });
    groups.get(key).nodes.push(n);
  }
  const out = [...groups.values()];
  const empty = out.filter((g) => !g.key && groupBy !== 'type');
  return [...out.filter((g) => !(!g.key && groupBy !== 'type')), ...empty];
}

/* How strongly a row stands out: the top five at full strength, then fading
 * down to a floor, so what mattered most is what the eye meets first. */
function fadeOf(index) {
  if (index < 5) return { opacity: 1, scale: 1 };
  const k = Math.min(1, (index - 4) / 12);
  return { opacity: Math.round((1 - 0.55 * k) * 100) / 100, scale: Math.round((1 - 0.12 * k) * 100) / 100 };
}

/* A SPAN OF DAYS (2.14.5). Another plugin can open the Map on exactly some days: ICOR Planner's "Where the week went"
 * calls api.open('map', { from, to }) with the week it shows. The span is a look, not a setting: it is never saved,
 * the member's own range stays as it was, and the range control goes back to it in one click. `spanArg` makes the
 * argument safe ({ from, to } as day keys, from never after to) or null; `spanOf` works out, for `now`, what the
 * model needs (range: the days back to `from`; minDay: the days back to `to`, so what came after it is left out)
 * and how the span is said. Pure. */
const DAY_KEY = /^(\d{4})-(\d{2})-(\d{2})/;
const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function dayKeyArg(v) {
  if (v instanceof Date && !isNaN(v)) return D.dayKeyOf(v);
  const m = DAY_KEY.exec(typeof v === 'string' ? v.trim() : '');
  if (!m) return null;
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  /* 2026-02-31 is not a day */
  return d.getFullYear() === +m[1] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[3] ? D.dayKeyOf(d) : null;
}

function spanArg(arg) {
  if (!arg || typeof arg !== 'object' || Array.isArray(arg)) return null;
  const a = dayKeyArg(arg.from), b = dayKeyArg(arg.to);
  if (!a || !b) return null;
  return a <= b ? { from: a, to: b } : { from: b, to: a };
}

/* Signed whole days from `key` to today: 0 today, 1 yesterday, -1 tomorrow. */
function daysBack(key, now) {
  const m = DAY_KEY.exec(key);
  const ref = now || new Date();
  const today = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate());
  return Math.round((today - new Date(+m[1], +m[2] - 1, +m[3])) / 86400000);
}

/* "Mon 30 Nov", with the year when the span is not all in this year. */
function shortDay(key, withYear) {
  const m = DAY_KEY.exec(key);
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  return `${SHORT_DAYS[d.getDay()]} ${d.getDate()} ${SHORT_MONTHS[d.getMonth()]}${withYear ? ` ${d.getFullYear()}` : ''}`;
}

function spanYears(span, now) {
  const year = String((now || new Date()).getFullYear());
  return span.from.slice(0, 4) !== year || span.to.slice(0, 4) !== year;
}

/* "Mon 30 Nov – Sun 6 Dec"; one day alone is "Sun 6 Dec". */
function spanLabel(span, now) {
  const withYear = spanYears(span, now);
  return span.from === span.to ? shortDay(span.from, withYear) : `${shortDay(span.from, withYear)} – ${shortDay(span.to, withYear)}`;
}

function spanOf(arg, now) {
  const span = spanArg(arg);
  if (!span) return null;
  const ref = now || new Date();
  const back = daysBack(span.from, ref), last = daysBack(span.to, ref);
  const thisWeek = D.weekStartKey(ref);
  const lastWeek = D.addDaysKey(thisWeek, -7);
  const week = span.to === D.addDaysKey(span.from, 6) ? (span.from === thisWeek ? 'this week' : span.from === lastWeek ? 'last week' : null) : null;
  const label = spanLabel(span, ref);
  const withYear = spanYears(span, ref);
  return {
    from: span.from, to: span.to,
    /* a span all in the future holds nothing: minDay over range lets no day through */
    range: Math.max(0, back), minDay: back < 0 ? 1 : Math.max(0, last),
    label,
    /* "Career took about half of this week", "Career led Mon 23 Nov – Sun 29 Nov" */
    words: week || label,
    /* "Nothing this week", "Nothing between Mon 23 Nov and Sun 29 Nov" */
    when: week || (span.from === span.to ? `on ${label}` : `between ${shortDay(span.from, withYear)} and ${shortDay(span.to, withYear)}`),
  };
}

/* The views 2.0.0 saved in views.json, made safe, or null when there are none. Read once, to move them into the
 * settings; nothing writes that file any more. */
async function readOldViews(adapter) {
  try {
    if (!adapter || !(await adapter.exists(OLD_VIEWS_PATH))) return null;
    const got = normaliseViews(JSON.parse(await adapter.read(OLD_VIEWS_PATH)));
    return got.views.length ? got : null;
  } catch (e) {
    return null;
  }
}

module.exports = {
  OLD_VIEWS_PATH, VIEWS_SCHEMA, RANGES, RANGE_LABEL, GROUPS, GROUP_LABEL, MAX_VIEWS, DEFAULT_FILTERS,
  normaliseFilters, normaliseView, normaliseViews, defaultViews, addView, removeView, togglePin, sameFilters,
  viewForKey, applyFilters, groupNodes, fadeOf, readOldViews, spanArg, spanOf, spanLabel,
};
};

/* ===== src/who.js ===== */
__focusModules["who"] = function (module, exports, require) {
/* WHO DID THE WORK (2.0.0; the AI's "Changed:" lines since 2.1.0): Me, AI, or together.
 *
 * Every note on the map and in the list carries one of three marks:
 *   - me:       the member worked on it (opened it, wrote about it in a daily
 *               note, or it changed on a day no AI touched it);
 *   - ai:       only an AI changed it. The AI log (`type: log` notes, one per
 *               day: "## 14:05 · Claude · <where>" and a line per change that
 *               names the notes as [[links]]) and every ICOR Agents conversation
 *               (`type: conversation`: under an answer, "Changed: [[…]]" names
 *               the notes it created or edited) say which notes. A "Read:"
 *               line (notes it only read) is no work on them; the one
 *               "Worked on:" line of ICOR Agents before 1.4.3 counts as before;
 *   - together: the AI changed it in a conversation the member started, or
 *               the member and the AI both worked on it the same day.
 * When both worked on it on different days, the more recent one decides.
 * The parsers are pure; `collectAiWork` reads the notes through what it is
 * handed, so the gates feed it a fake vault. */


const { dayIndexOf } = require('./dates');

const WHO = { me: 'me', ai: 'ai', together: 'together' };
const WHO_FILTERS = ['all', 'me', 'together', 'ai'];
const WHO_LABEL = { all: 'All', me: 'Me', together: 'With AI', ai: 'AI only' };

const LINK_RE = /\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g;

function linksIn(text) {
  const out = [];
  for (const m of String(text || '').matchAll(LINK_RE)) {
    const t = m[1].trim();
    if (t && !out.includes(t)) out.push(t);
  }
  return out;
}

function stripFrontmatter(text) {
  const s = String(text || '');
  if (!s.startsWith('---')) return s;
  const end = s.indexOf('\n---', 3);
  return end < 0 ? s : s.slice(s.indexOf('\n', end + 4) + 1 || s.length);
}

/* One day's AI log: its entries, each { time, who, where: [..], links: [..] }.
 * A line before the first heading belongs to no entry and is skipped. */
function parseAiLog(text) {
  const entries = [];
  let cur = null;
  for (const line of stripFrontmatter(text).split('\n')) {
    const h = /^##\s+(\d{1,2}:\d{2})\s*·\s*([^·]+?)\s*(?:·\s*(.+?))?\s*$/.exec(line);
    if (h) {
      cur = { time: h[1], who: h[2].trim(), where: h[3] ? h[3].split(';').map((s) => s.trim()).filter(Boolean) : [], links: [] };
      entries.push(cur);
      continue;
    }
    if (!cur) continue;
    for (const l of linksIn(line)) if (!cur.links.includes(l)) cur.links.push(l);
  }
  return entries;
}

/* One conversation note: who spoke first, and every note an answer says it
 * changed ("Changed:", or "Worked on:" from ICOR Agents before 1.4.3; never
 * "Read:"). The member speaks as **You**. */
function parseConversation(text) {
  const body = stripFrontmatter(text);
  let first = null;
  let memberTurns = 0;
  const changed = [];
  for (const line of body.split('\n')) {
    const t = /^\*\*(.+?)\*\*\s*·\s*\d{1,2}:\d{2}\s*$/.exec(line.trim());
    if (t) {
      const speaker = t[1].replace(/^\[\[|\]\]$/g, '').trim();
      const isMember = speaker.toLowerCase() === 'you';
      if (first === null) first = isMember ? 'member' : 'ai';
      if (isMember) memberTurns += 1;
      continue;
    }
    const w = /^\s*(?:Changed|Worked on):\s*(.*)$/i.exec(line);
    if (w) for (const l of linksIn(w[1])) if (!changed.includes(l)) changed.push(l);
  }
  return { memberStarted: first === 'member', memberTurns, changed };
}

/* The day a log or conversation note is about: its `date` property, else the
 * date its name starts with. */
function noteDayKey(frontmatter, basename) {
  const v = frontmatter && frontmatter.date;
  const m = /^(\d{4}-\d{2}-\d{2})/.exec(typeof v === 'string' ? v.trim() : (v instanceof Date ? v.toISOString() : ''));
  if (m) return m[1];
  const b = /^(\d{4}-\d{2}-\d{2})/.exec(String(basename || ''));
  return b ? b[1] : null;
}

/* Read every AI log and conversation in the window and say which notes the
 * AI worked on, on which day, and whether with the member.
 *   files:     the vault's markdown files
 *   typeOf(f): the note's `type`; frontmatter(f): its properties
 *   read(f):   Promise<string>, the note's text (the caller caches it)
 *   resolve(linktext, sourcePath): a vault path, or null
 * Returns { marks: Map<path, [{ day, who }]>, events: [{ kind, path, day, who, title, notes }] }. */
async function collectAiWork({ files, typeOf, frontmatter, read, resolve, now, windowDays, logType, conversationType }) {
  const marks = new Map();
  const events = [];
  const mark = (path, day, who) => {
    if (!path) return;
    const list = marks.get(path) || [];
    if (!list.some((x) => x.day === day && x.who === who)) list.push({ day, who });
    marks.set(path, list);
  };
  for (const f of files) {
    const type = typeOf(f);
    if (type !== logType && type !== conversationType) continue;
    const key = noteDayKey(frontmatter(f), f.basename);
    const day = key ? dayIndexOf(key, now) : -1;
    if (day < 0 || day > windowDays) continue;
    let text;
    try { text = await read(f); } catch (e) { continue; }
    if (type === logType) {
      for (const entry of parseAiLog(text)) {
        const notes = [];
        for (const w of entry.where) { const p = resolve(w, f.path, true); if (p && !notes.includes(p)) notes.push(p); }
        for (const l of entry.links) { const p = resolve(l, f.path, false); if (p && !notes.includes(p)) notes.push(p); }
        for (const p of notes) mark(p, day, WHO.ai);
        events.push({ kind: 'log', path: f.path, day, who: WHO.ai, title: `${entry.who} · ${entry.time}`, by: entry.who, notes });
      }
    } else {
      const c = parseConversation(text);
      const who = c.memberStarted ? WHO.together : WHO.ai;
      const notes = [];
      for (const l of c.changed) { const p = resolve(l, f.path, false); if (p && !notes.includes(p)) notes.push(p); }
      for (const p of notes) mark(p, day, who);
      events.push({ kind: 'conversation', path: f.path, day, who, title: f.basename, notes, turns: c.memberTurns });
    }
  }
  return { marks, events };
}

/* The mark one note gets. Days are day indexes (0 = today):
 *   member:   days the member left a sign (opens, daily-note mentions);
 *   edits:    days the file changed;
 *   ai:       days the AI changed it on its own;
 *   together: days the AI changed it in a conversation the member started.
 * An edit on a day the AI changed the note is the AI's. */
function whoOf({ member = [], edits = [], ai = [], together = [] } = {}) {
  const aiSet = new Set(ai);
  if (together.length) return WHO.together;
  const mine = new Set(member);
  for (const d of edits) if (!aiSet.has(d)) mine.add(d);
  if (!aiSet.size) return WHO.me;
  if (!mine.size) return WHO.ai;
  for (const d of mine) if (aiSet.has(d)) return WHO.together;
  const lastMine = Math.min(...mine), lastAi = Math.min(...aiSet);
  return lastMine < lastAi ? WHO.me : WHO.ai;
}

/* Whether a note with mark `who` passes the "Who did the work" filter. */
function matchWho(filter, who) {
  if (!filter || filter === 'all') return true;
  return (who || WHO.me) === filter;
}

/* Several marks in one (a project and its tasks): together wins, then
 * mixed me + ai is together, else whichever there is. */
function mergeWho(list) {
  const s = new Set(list.filter(Boolean));
  if (s.has(WHO.together) || (s.has(WHO.me) && s.has(WHO.ai))) return WHO.together;
  if (s.has(WHO.ai)) return WHO.ai;
  return WHO.me;
}

module.exports = {
  WHO, WHO_FILTERS, WHO_LABEL, linksIn, stripFrontmatter, parseAiLog, parseConversation, noteDayKey, collectAiWork,
  whoOf, matchWho, mergeWho,
};
};

/* ===== src/words.js ===== */
__focusModules["words"] = function (module, exports, require) {
/* THE WORDS FOCUS SAYS (2.2.0): counts, names and empty lines.
 *
 * - A count says "1 task", "2 tasks", never "1 tasks" (R3-10).
 * - A note's name is what a person would call it, not its file name (R3-11):
 *   a task its `title`; a journal entry its first `# heading`, else its file
 *   name without the date, with the capitals its linked people, projects and
 *   topics carry ("2026-12-02_coffee-with-alex-rivera" with Alex Rivera
 *   linked: "Coffee with Alex Rivera"), the way ICOR Journal titles it; a PDF
 *   highlight the start of its quote, or "Area on p. 1 of <document>".
 * - An empty map or list says why it is empty for the filters chosen: with
 *   "With AI" chosen and nothing done with the AI, it says so (R3-11a).
 *
 * Pure, so the gates can test every line. */


const S = require('./schema');

/* "1 task", "3 tasks", "0 events". `many` defaults to `one` + "s". */
function count(n, one, many) {
  const k = Number.isFinite(Number(n)) ? Number(n) : 0;
  return `${k} ${k === 1 ? one : (many || one + 's')}`;
}

/* A link's name: "[[06 Sources/Why your notes need a home|Why…]]" -> "Why your notes need a home". */
function linkName(raw) {
  const v = Array.isArray(raw) ? raw[0] : raw;
  if (typeof v !== 'string' || !v.trim()) return null;
  const inner = v.trim().replace(/^!?\[\[/, '').replace(/\]\]$/, '').split('|')[0].split('#')[0];
  const name = inner.split('/').pop().replace(/\.(md|pdf)$/i, '').trim();
  return name || null;
}

/* Every link name a property holds (a list or one link). */
function linkNames(raw) {
  const list = Array.isArray(raw) ? raw : (raw == null ? [] : [raw]);
  return list.map(linkName).filter(Boolean);
}

/* 2026-12-02_coffee-with-alex-rivera -> "Coffee with alex rivera" (ICOR Journal's rule). */
function titleFromName(basename) {
  const rest = String(basename || '').replace(/^\d{4}-\d{2}-\d{2}[ _-]*/, '').replace(/[-_]+/g, ' ').trim();
  if (!rest) return '';
  return rest.charAt(0).toUpperCase() + rest.slice(1);
}

/* Gives back the capitals a file name lost, from the names the entry links:
 * "Coffee with alex rivera" + ["Alex Rivera"] -> "Coffee with Alex Rivera". */
function recase(title, names) {
  const words = new Map();
  for (const n of names || []) {
    for (const w of String(n).split(/\s+/)) if (w && w !== w.toLowerCase()) words.set(w.toLowerCase(), w);
  }
  return String(title).split(' ').map((w, i) => {
    const out = words.get(w.toLowerCase()) || w;
    return i === 0 ? out.charAt(0).toUpperCase() + out.slice(1) : out;
  }).join(' ');
}

/* A journal entry's title: its first "# heading", else its file name made readable. */
function journalTitle({ basename, heading, frontmatter }) {
  if (typeof heading === 'string' && heading.trim()) return heading.trim();
  const fm = frontmatter || {};
  const named = titleFromName(basename);
  if (!named) return String(basename || '');
  const names = [...linkNames(fm.linked_people), ...linkNames(fm.linked_projects), ...linkNames(fm.linked_topics), ...linkNames(fm.key_element)];
  return recase(named, names);
}

/* The start of a quote, at most `max` characters, cut at a word: "Most people do not have…". */
function quoteStart(text, max = 60) {
  const t = String(text || '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max + 1);
  const at = cut.lastIndexOf(' ');
  return (at > max * 0.5 ? cut.slice(0, at) : t.slice(0, max)).replace(/[\s,.;:–-]+$/, '') + '…';
}

/* A PDF highlight's name: the start of its quote, or "Area on p. 1 of Why your notes need a home". */
function highlightLabel(frontmatter, basename) {
  const fm = frontmatter || {};
  if (typeof fm.quote === 'string' && fm.quote.trim()) return quoteStart(fm.quote);
  const doc = linkName(fm.document) || linkName(fm.source_file);
  const page = Number.isFinite(Number(fm.page)) && Number(fm.page) > 0 ? Number(fm.page) : null;
  if (doc && page) return `Area on p. ${page} of ${doc}`;
  if (doc) return `Area of ${doc}`;
  if (page) return `Area on p. ${page}`;
  return String(basename || 'Highlight');
}

/* A note's name as people read it (2.7.0, final pass): a vault names a file "Company (Key Element)" when two notes share
 * a name; the bracket is for the file system, and the row already shows the type as its badge, so it goes. */
const TYPE_WORD_RE = /\s*\((?:Key Element|Goal|Project|Topic|Habit|Person|Company|Note|Source|Journal entry|Task)\)\s*$/i;
function bareName(name) {
  const n = String(name == null ? '' : name);
  return n.replace(TYPE_WORD_RE, '').trim() || n;
}

/* What a note is called anywhere in Focus (the map, the list, the cards).
 * `note`: { type, basename, frontmatter, heading } */
function displayName(schema, note) {
  const n = note || {};
  const fm = n.frontmatter || {};
  const type = n.type || S.typeOfNote(fm);
  if (S.isKindOf(schema, type, S.T.task) && typeof fm.title === 'string' && fm.title.trim()) return fm.title.trim();
  if (S.isKindOf(schema, type, S.T.journal)) return journalTitle({ basename: n.basename, heading: n.heading, frontmatter: fm });
  if (S.isKindOf(schema, type, S.T.highlight)) return highlightLabel(fm, n.basename);
  return bareName(n.basename || '');
}

/* "today", "in the last 7 days", "this quarter"; on a span of days (2.14.5) "this week" or "between Mon 23 Nov and Sun 29 Nov". */
function rangePhrase(range, span) {
  if (span) return span.when;
  if (range === 0) return 'today';
  if (range === 90) return 'this quarter';
  return `in the last ${range} days`;
}

/* What an empty map or list says, for the filters chosen.
 * `filters`: { who, range, types, myLife, activeOnly }; `lead`: the lead bot's name. */
function emptyLine(filters, lead) {
  const f = filters || {};
  const when = rangePhrase(f.range == null ? 7 : f.range, f.span);
  const ai = lead || 'your AI';
  const narrowed = (Array.isArray(f.types) && f.types.length) || f.myLife || f.activeOnly;
  if (f.who === 'together') {
    return narrowed
      ? `Nothing of these kinds you did with AI ${when}. Clear a kind, or ask ${ai}: what you work on together shows here.`
      : `Nothing you did with AI ${when}. Ask ${ai}, and what you work on together shows here.`;
  }
  if (f.who === 'ai') {
    return narrowed
      ? `Nothing of these kinds the AI did on its own ${when}. Clear a kind to see more.`
      : `Nothing the AI did on its own ${when}. What ${ai} changes without you shows here.`;
  }
  if (f.who === 'me') {
    return narrowed
      ? `Nothing of these kinds you touched ${when}. Widen the range or clear a kind.`
      : `Nothing you touched ${when}. Open or write a note and it appears here.`;
  }
  if (narrowed) return `Nothing of these kinds ${when}. Widen the range or clear a kind.`;
  return `Nothing ${when} yet. Touch a note and it appears here.`;
}

module.exports = { bareName, count, linkName, linkNames, titleFromName, recase, journalTitle, quoteStart, highlightLabel, displayName, rangePhrase, emptyLine };
};

module.exports = __focusRequire('./plugin');
module.exports.default = module.exports;
