import ThameslinkClass700 from './systems/rolling-stock/TLClass700'
import BombardierXstar from './systems/rolling-stock/BombardierXstar'
import TfWTrainFx from './systems/rolling-stock/TfWTrainFx'
import TfWTelevic from './systems/rolling-stock/TfWTelevic'
import FGWTrainFx from './systems/rolling-stock/FGWTrainFx'
import NorthernTrainFx from './systems/rolling-stock/NorthernTrainFx'
import AvantiPendolino from './systems/rolling-stock/AvantiPendolino'
import WMTClass172 from './systems/rolling-stock/WMTClass172'
import WMTClass323 from './systems/rolling-stock/WMTClass323'
import WMTClass730 from './systems/rolling-stock/WMTClass730'
import MerseyrailClass777 from './systems/rolling-stock/MerseyrailClass777'

import AmeyPhil from './systems/stations/AmeyPhil'
import AmeyCelia from './systems/stations/AmeyCelia'
import ScotRail from './systems/stations/ScotRail'

import Banedanmark from './systems/international/denmark/Banedanmark'

import TfLJubileeLine from './systems/rolling-stock/TfLJubileeLine'
import TfLNorthernLine from './systems/rolling-stock/TfLNorthernLine'
import TfLElizabethLine from './systems/rolling-stock/TfLElizabeth'
import TfLPiccadillyLine from './systems/rolling-stock/TfLPiccadillyLine'
import TfLDLR from './systems/rolling-stock/TfLDLR'
import LnerAzuma from './systems/rolling-stock/LNERAzuma'

import type TrainAnnouncementSystem from './TrainAnnouncementSystem'
import type StationAnnouncementSystem from './StationAnnouncementSystem'
import type { AnnouncementSystemClass } from './AnnouncementSystem'

export const AllTrainAnnouncementSystems: AnnouncementSystemClass<TrainAnnouncementSystem>[] = [
  ThameslinkClass700,
  BombardierXstar,
  TfWTrainFx,
  TfWTelevic,
  LnerAzuma,
  FGWTrainFx,
  NorthernTrainFx,
  AvantiPendolino,
  WMTClass172,
  WMTClass172,
  WMTClass323,
  WMTClass730,
  MerseyrailClass777,
]

export const AllStationAnnouncementSystems: AnnouncementSystemClass<StationAnnouncementSystem>[] = [AmeyPhil, AmeyCelia, ScotRail, Banedanmark]

export const AllOtherAnnouncementSystems: AnnouncementSystemClass[] = [
  TfLJubileeLine,
  TfLNorthernLine,
  TfLElizabethLine,
  TfLPiccadillyLine,
  TfLDLR,
]

export const AllAnnouncementSystems: AnnouncementSystemClass[] = [
  ...AllStationAnnouncementSystems,
  ...AllTrainAnnouncementSystems,
  ...AllOtherAnnouncementSystems,
]
