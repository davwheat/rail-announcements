import CallingAtSelector from '@components/CallingAtSelector'
import CustomAnnouncementPane, { ICustomAnnouncementPreset } from '@components/PanelPanes/CustomAnnouncementPane'
import { AllStationsTitleValueMap } from '@data/StationManipulators'
import crsToStationItemMapper from '@helpers/crsToStationItemMapper'
import { AnyCustomAnnouncementTab, AudioItem, AudioItemObject, CustomAnnouncementTab } from '../../AnnouncementSystem'
import TrainAnnouncementSystem from '../../TrainAnnouncementSystem'
import CustomButtonPane from '@components/PanelPanes/CustomButtonPane'

interface IApproachingStationAnnouncementOptions {
  nextStation: string
  mindTheGap: boolean
  terminatesHere: boolean
}

interface IStoppedAtStationAnnouncementOptions {
  toc: string
  thisStation: string
  terminatesAt: string
  nextStation: string
}

interface IDepartedStationAnnouncementOptions {
  toc: string
  terminatesAt: string
  callingAtCodes: { crsCode: string; name: string; randomId: string }[]
}

export default class WMTClass730 extends TrainAnnouncementSystem {
  readonly NAME = 'West Midlands Trains Class 730 - Julie Berry'
  readonly ID = 'WMT_CLASS_730_V1'
  readonly FILE_PREFIX = 'WMT/730'
  readonly SYSTEM_TYPE = 'train'
  readonly DESCRIPTION = 'Generate West Midlands Trains Class 730 on-train announcements using real audio recordings from Julie Berry.'

  private async playApproachingStationAnnouncement(options: IApproachingStationAnnouncementOptions, download: boolean = false): Promise<void> {
    const files: AudioItem[] = []

    if (!this.validateStationExists(options.nextStation)) return

    files.push('we are now approaching')

    if (options.terminatesHere) {
      files.push({ id: `stations.high.${options.nextStation}` })
      files.push('our final station')
    } else {
      files.push({ id: `stations.low.${options.nextStation}` })
    }

    if (options.mindTheGap) {
      files.push('please mind the gap when leaving the train and step')
    }

    await this.playAudioFiles(files, download)
  }

  private async playStoppedAtStationAnnouncement(options: IStoppedAtStationAnnouncementOptions, download: boolean = false): Promise<void> {
    const files: AudioItem[] = []

    if (
      !this.validateStationExists(options.thisStation) ||
      !this.validateStationExists(options.nextStation) ||
      !this.validateStationExists(options.terminatesAt)
    )
      return

    files.push('this is')
    files.push({ id: `stations.low.${options.thisStation}` })

    if (options.thisStation == options.terminatesAt) {
      files.push('this is')
      files.push('our final station')

      if (options.toc == 'WMR') {
        files.push('thank you for travelling with wmr')
      } else {
        files.push('thank you for travelling with lnr')
      }
    } else {
      if (options.toc == 'WMR') {
        files.push('welcome aboard this wmr service for')
      } else {
        files.push('welcome aboard this lnr service for')
      }

      files.push({ id: `stations.low.${options.terminatesAt}` })
      files.push('the next stop will be')
      files.push({ id: `stations.low.${options.nextStation}` })
    }

    await this.playAudioFiles(files, download)
  }

  private async playDepartedStationAnnouncement(options: IDepartedStationAnnouncementOptions, download: boolean = false): Promise<void> {
    const files: AudioItem[] = []

    if (!this.validateStationExists(options.terminatesAt)) return

    const callingAtCodes = options.callingAtCodes.map(stop => stop.crsCode)

    if (options.toc == 'WMR') {
      files.push('welcome aboard this wmr service for')
    } else {
      files.push('welcome aboard this lnr service for')
    }

    files.push({ id: `stations.low.${options.terminatesAt}` })
    files.push('we will be calling at')

    const remainingStops = [
      ...callingAtCodes.map((crsCode): AudioItemObject => ({ id: `stations.high.${crsCode}` })),
      { id: `stations.low.${options.terminatesAt}` },
    ]

    if (callingAtCodes.some(code => !this.validateStationExists(code))) return

    files.push(...this.pluraliseAudio(remainingStops))

    await this.playAudioFiles(files, download)
  }

  private RealAvailableStationNames = [
    'ACB',
    'ACG',
    'ADD',
    'ALB',
    'ALV',
    'APG',
    'APS',
    'ASG',
    'AST',
    'ATH',
    'BBK',
    'BBS',
    'BDM',
    'BEH',
    'BEP',
    'BER',
    'BHI',
    'BHM',
    'BKD',
    'BKM',
    'BKT',
    'BKW',
    'BLX',
    'BLY',
    'BMO',
    'BMV',
    'BRV',
    'BSC',
    'BSH',
    'BSJ',
    'BSW',
    'BTG',
    'BUL',
    'BWB',
    'BWN',
    'BWO',
    'CAA',
    'CAO',
    'CED',
    'CLV',
    'CNL',
    'COS',
    'COV',
    'CRA',
    'CRD',
    'CRE',
    'CSL',
    'CSY',
    'CWL',
    'DDG',
    'DDP',
    'DTW',
    'DUD',
    'DZY',
    'ERD',
    'EUS',
    'EWD',
    'FEN',
    'FOK',
    'FWY',
    'GMV',
    'GSN',
    'GVH',
    'HAG',
    'HBY',
    'HFD',
    'HIA',
    'HLG',
    'HML',
    'HNF',
    'HNL',
    'HRW',
    'HSD',
    'HTF',
    'HTN',
    'HWW',
    'JEQ',
    'KDG',
    'KGL',
    'KID',
    'KMH',
    'KNN',
    'KNW',
    'LAW',
    'LBK',
    'LBZ',
    'LED',
    'LEH',
    'LGG',
    'LIC',
    'LID',
    'LIF',
    'LIV',
    'LMS',
    'LOB',
    'LPT',
    'LPW',
    'LPY',
    'LTV',
    'LYE',
    'MGN',
    'MKC',
    'MLB',
    'MSH',
    'MVL',
    'NFD',
    'NMP',
    'NUN',
    'ODA',
    'ODB',
    'ODC',
    'ODD',
    'ODE',
    'ODF',
    'ODG',
    'ODH',
    'ODJ',
    'OHL',
    'OKN',
    'OLT',
    'PKG',
    'PKT',
    'PRY',
    'PSW',
    'RDC',
    'RGL',
    'RGT',
    'RID',
    'ROW',
    'RUG',
    'RUN',
    'SAA',
    'SAD',
    'SAV',
    'SBJ',
    'SBT',
    'SCF',
    'SEN',
    'SFN',
    'SGB',
    'SHR',
    'SLY',
    'SMA',
    'SMR',
    'SNE',
    'SOL',
    'SOT',
    'SRI',
    'SRL',
    'STA',
    'SUT',
    'SWR',
    'TAB',
    'TAM',
    'TFC',
    'THL',
    'THW',
    'TIP',
    'TLK',
    'TRI',
    'TTA',
    'TTB',
    'TTC',
    'TYS',
    'UNI',
    'WDE',
    'WFJ',
    'WFN',
    'WLN',
    'WMB',
    'WMC',
    'WMR',
    'WOB',
    'WOF',
    'WOL',
    'WOS',
    'WRP',
    'WRW',
    'WSF',
    'WSL',
    'WTE',
    'WTT',
    'WVH',
    'WWW',
    'WYL',
    'WYT',
    'XGQ',
    'YRD',
  ]

  readonly AvailableStationNames = {
    high: this.RealAvailableStationNames,
    low: this.RealAvailableStationNames,
  }

  private AvailableTOCs: { title: string; value: string }[] = [
    { title: 'West Midlands Railway', value: 'WMR' },
    { title: 'London Northwestern Railway', value: 'LNR' },
  ]

  readonly customAnnouncementTabs: Record<string, AnyCustomAnnouncementTab> = {
    approachingStation: {
      name: 'Approaching station',
      component: CustomAnnouncementPane,
      defaultState: {
        nextStation: this.RealAvailableStationNames[0],
        mindTheGap: true,
        terminatesHere: false,
      },
      props: {
        playHandler: this.playApproachingStationAnnouncement.bind(this),
        options: {
          nextStation: {
            name: 'Next station',
            default: this.RealAvailableStationNames[0],
            options: AllStationsTitleValueMap.filter(s => this.RealAvailableStationNames.includes(s.value)),
            type: 'select',
          },
          mindTheGap: {
            name: 'Mind the gap?',
            type: 'boolean',
            default: true,
          },
          terminatesHere: {
            name: 'Terminates here?',
            type: 'boolean',
            default: false,
          },
        },
      },
    } satisfies CustomAnnouncementTab<IApproachingStationAnnouncementOptions>,
    stoppedAtStation: {
      name: 'Stopped at station',
      component: CustomAnnouncementPane,
      defaultState: {
        toc: this.AvailableTOCs[0].value,
        thisStation: this.RealAvailableStationNames[0],
        terminatesAt: this.RealAvailableStationNames[0],
        nextStation: this.RealAvailableStationNames[0],
      },
      props: {
        playHandler: this.playStoppedAtStationAnnouncement.bind(this),
        options: {
          toc: {
            name: 'TOC',
            default: this.AvailableTOCs[0].value,
            options: this.AvailableTOCs,
            type: 'select',
          },
          thisStation: {
            name: 'This station',
            default: this.RealAvailableStationNames[0],
            options: AllStationsTitleValueMap.filter(s => this.RealAvailableStationNames.includes(s.value)),
            type: 'select',
          },
          terminatesAt: {
            name: 'Terminates at',
            default: this.RealAvailableStationNames[0],
            options: AllStationsTitleValueMap.filter(s => this.RealAvailableStationNames.includes(s.value)),
            type: 'select',
          },
          nextStation: {
            name: 'Next station',
            default: this.RealAvailableStationNames[0],
            options: AllStationsTitleValueMap.filter(s => this.RealAvailableStationNames.includes(s.value)),
            type: 'select',
          },
        },
      },
    } satisfies CustomAnnouncementTab<IStoppedAtStationAnnouncementOptions>,
    departedStation: {
      name: 'Departed station',
      component: CustomAnnouncementPane,
      defaultState: {
        toc: this.AvailableTOCs[0].value,
        terminatesAt: this.RealAvailableStationNames[0],
        callingAtCodes: [],
      },
      props: {
        playHandler: this.playDepartedStationAnnouncement.bind(this),
        options: {
          toc: {
            name: 'TOC',
            default: this.AvailableTOCs[0].value,
            options: this.AvailableTOCs,
            type: 'select',
          },
          terminatesAt: {
            name: 'Terminates at',
            default: this.RealAvailableStationNames[0],
            options: AllStationsTitleValueMap.filter(s => this.RealAvailableStationNames.includes(s.value)),
            type: 'select',
          },
          callingAtCodes: {
            name: '',
            type: 'custom',
            component: CallingAtSelector,
            props: {
              availableStations: this.RealAvailableStationNames,
            },
            default: [],
          },
        },
      },
    } satisfies CustomAnnouncementTab<IDepartedStationAnnouncementOptions>,
    announcementButtons: {
      name: 'Announcement buttons',
      component: CustomButtonPane,
      props: {
        buttons: [
          {
            label: 'BTP 61016',
            play: this.playAudioFiles.bind(this, ['buttons.if you see something that doesnt look right speak to staff or text the btp']),
            download: this.playAudioFiles.bind(
              this,
              ['buttons.if you see something that doesnt look right speak to staff or text the btp'],
              true,
            ),
          },
        ],
      },
    },
  }
}
