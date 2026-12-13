import CallingAtSelector from '@components/CallingAtSelector'
import CustomAnnouncementPane, { ICustomAnnouncementPreset } from '@components/PanelPanes/CustomAnnouncementPane'
import { AllStationsTitleValueMap } from '@data/StationManipulators'
import crsToStationItemMapper from '@helpers/crsToStationItemMapper'
import { AnyCustomAnnouncementTab, AudioItem, AudioItemObject, CustomAnnouncementTab } from '../../AnnouncementSystem'
import TrainAnnouncementSystem from '../../TrainAnnouncementSystem'
import CustomButtonPane from '@components/PanelPanes/CustomButtonPane'

interface IApproachingStationAnnouncementOptions {
  stationCode: string
  terminatesHere: boolean
}

interface IStoppedAtStationAnnouncementOptions {
  stationCode: string
  terminatesHere: boolean
}

interface IDepartedStationAnnouncementOptions {
  terminatesAt: string
  readAllStations: boolean
  cctv: boolean
  belongings: boolean
  callingAtCodes: { crsCode: string; name: string; randomId: string }[]
}

export default class SEClass395 extends TrainAnnouncementSystem {
  readonly NAME = 'Southeastern Class 395 - Julie Berry'
  readonly ID = 'SE_CLASS_395_V1'
  readonly FILE_PREFIX = 'SE/395'
  readonly SYSTEM_TYPE = 'train'
  readonly DESCRIPTION = 'Generate Southeastern Class 395 on-train announcements using real audio recordings from Julie Berry.'

  private async playApproachingStationAnnouncement(options: IApproachingStationAnnouncementOptions, download: boolean = false): Promise<void> {
    const files: AudioItem[] = []

    if (!this.validateStationExists(options.stationCode)) return

    files.push('gong')
    files.push('we will shortly be arriving at')
    files.push({ id: `stations.low.${options.stationCode}` })

    await this.playAudioFiles(files, download)
  }

  private async playStoppedAtStationAnnouncement(options: IStoppedAtStationAnnouncementOptions, download: boolean = false): Promise<void> {
    const files: AudioItem[] = []

    if (!this.validateStationExists(options.stationCode)) return

    files.push('gong')
    files.push('we have now arrived at')
    files.push({ id: `stations.low.${options.stationCode}` })

    await this.playAudioFiles(files, download)
  }

  private async playDepartedStationAnnouncement(options: IDepartedStationAnnouncementOptions, download: boolean = false): Promise<void> {
    const files: AudioItem[] = []

    if (!this.validateStationExists(options.terminatesAt)) return

    const callingAtCodes = options.callingAtCodes.map(stop => stop.crsCode)

    files.push('gong')
    files.push('this is a southeastern service to')

    const remainingStops = [
      ...callingAtCodes.map((crsCode): AudioItemObject => ({ id: `stations.high.${crsCode}` })),
      { id: `stations.low.${options.terminatesAt}` },
    ]

    if (remainingStops.length <= 1) {
      files.push({ id: `stations.low.${options.terminatesAt}` })
      await this.playAudioFiles(files, download)
      return
    } else {
      files.push({ id: `stations.high.${options.terminatesAt}` })
    }

    if (callingAtCodes.some(code => !this.validateStationExists(code))) return

    if (options.readAllStations) {
      files.push('we will be calling at')
      files.push(...this.pluraliseAudio(remainingStops))
    }

    if (options.cctv)
      files.push('in the interests of your safety and security cctv is in operation on this service')

    if (options.belongings)
      files.push('please keep your belongings with you and tell the police or a member of staff if you see anything suspicious')

    files.push('the next station is')
    files.push({ id: `stations.low.${callingAtCodes[0]}` })

    await this.playAudioFiles(files, download)
  }

  private RealAvailableStationNames = [
    'AFK',
    'BCH',
    'BSR',
    'CBE',
    'CBW',
    'CIL',
    'CRT',
    'CSW',
    'CTM',
    'DEA',
    'DMP',
    'DVP',
    'EBD',
    'FAV',
    'FKC',
    'FKW',
    'GLM',
    'GRV',
    'HGM',
    'HNB',
    'MAR',
    'MDW',
    'MSR',
    'MTM',
    'NGT',
    'RAI',
    'RAM',
    'RTR',
    'SDG',
    'SDW',
    'SFA',
    'SIT',
    'SOO',
    'STP',
    'STU',
    'TEY',
    'THP',
    'WAM',
    'WGA',
    'WHI',
    'WHA',
    'WYE',
  ]

  readonly AvailableStationNames = {
    high: this.RealAvailableStationNames,
    low: this.RealAvailableStationNames,
  }

  readonly customAnnouncementTabs: Record<string, AnyCustomAnnouncementTab> = {
    approachingStation: {
      name: 'Approaching station',
      component: CustomAnnouncementPane,
      defaultState: {
        stationCode: this.RealAvailableStationNames[0],
        terminatesHere: false,
      },
      props: {
        playHandler: this.playApproachingStationAnnouncement.bind(this),
        options: {
          stationCode: {
            name: 'Next station',
            default: this.RealAvailableStationNames[0],
            options: AllStationsTitleValueMap.filter(s => this.RealAvailableStationNames.includes(s.value)),
            type: 'select',
          },
          terminatesHere: {
            name: 'Train terminates here?',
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
        stationCode: this.RealAvailableStationNames[0],
        terminatesHere: false,
      },
      props: {
        playHandler: this.playStoppedAtStationAnnouncement.bind(this),
        options: {
          stationCode: {
            name: 'This station',
            default: this.RealAvailableStationNames[0],
            options: AllStationsTitleValueMap.filter(s => this.RealAvailableStationNames.includes(s.value)),
            type: 'select',
          },
          terminatesHere: {
            name: 'Train terminates here?',
            type: 'boolean',
            default: false,
          },
        },
      },
    } satisfies CustomAnnouncementTab<IStoppedAtStationAnnouncementOptions>,
    departedStation: {
      name: 'Departed station',
      component: CustomAnnouncementPane,
      defaultState: {
        terminatesAt: this.RealAvailableStationNames[0],
        readAllStations: true,
        cctv: false,
        belongings: false,
        callingAtCodes: [],
      },
      props: {
        playHandler: this.playDepartedStationAnnouncement.bind(this),
        options: {
          terminatesAt: {
            name: 'Terminates at',
            default: this.RealAvailableStationNames[0],
            options: AllStationsTitleValueMap.filter(s => this.RealAvailableStationNames.includes(s.value)),
            type: 'select',
          },
          readAllStations: {
            name: 'Read all stations?',
            type: 'boolean',
            default: true,
          },
          cctv: {
            name: 'CCTV?',
            type: 'boolean',
            default: false,
          },
          belongings: {
            name: 'Keep belongings with you?',
            type: 'boolean',
            default: false,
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
            label: 'Gong',
            play: this.playAudioFiles.bind(this, ['gong']),
            download: this.playAudioFiles.bind(this, ['gong'], true),
          },
        ],
      },
    },
  }
}
