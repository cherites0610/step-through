/** 觀念說明與考題的 MDX 可以直接使用的元件（由章節頁傳給 <Content components={...} />） */
import M from './M.astro';
import Figure from './Figure.astro';
import OJ from './OJ.astro';
import LoopTriangle from './figures/LoopTriangle.astro';
import BigODefinition from './figures/BigODefinition.astro';
import GrowthChart from './figures/GrowthChart.astro';
import RecursionTree from './figures/RecursionTree.astro';
import MasterCases from './figures/MasterCases.astro';
import FileVsDbms from './figures/FileVsDbms.astro';
import ThreeSchema from './figures/ThreeSchema.astro';
import Independence from './figures/Independence.astro';
import DataModels from './figures/DataModels.astro';
import DbmsComponents from './figures/DbmsComponents.astro';
import EntityAttributes from './figures/EntityAttributes.astro';
import SchoolER from './figures/SchoolER.astro';
import MinMaxNotation from './figures/MinMaxNotation.astro';
import WeakEntity from './figures/WeakEntity.astro';
import Specialization from './figures/Specialization.astro';
import RelationTerms from './figures/RelationTerms.astro';
import SuperkeyLattice from './figures/SuperkeyLattice.astro';
import ForeignKeyCheck from './figures/ForeignKeyCheck.astro';
import DeleteActions from './figures/DeleteActions.astro';
import SelectProject from './figures/SelectProject.astro';
import JoinAsProduct from './figures/JoinAsProduct.astro';
import OuterJoin from './figures/OuterJoin.astro';
import Division from './figures/Division.astro';
import SqlOrder from './figures/SqlOrder.astro';
import OnVsWhere from './figures/OnVsWhere.astro';
import GroupHaving from './figures/GroupHaving.astro';
import Anomalies from './figures/Anomalies.astro';
import FdDiagram from './figures/FdDiagram.astro';
import NormalForms from './figures/NormalForms.astro';
import LossyJoin from './figures/LossyJoin.astro';
import BcnfTree from './figures/BcnfTree.astro';
import MvdSplit from './figures/MvdSplit.astro';
import PrimarySecondary from './figures/PrimarySecondary.astro';
import MultilevelIndex from './figures/MultilevelIndex.astro';
import BPlusTree from './figures/BPlusTree.astro';
import ExtendibleHash from './figures/ExtendibleHash.astro';
import ExternalSort from './figures/ExternalSort.astro';
import JoinCosts from './figures/JoinCosts.astro';
import QueryTrees from './figures/QueryTrees.astro';
import TxStates from './figures/TxStates.astro';
import PrecedenceGraphs from './figures/PrecedenceGraphs.astro';
import ScheduleClasses from './figures/ScheduleClasses.astro';
import TwoPhaseLocking from './figures/TwoPhaseLocking.astro';
import UndoRedo from './figures/UndoRedo.astro';
import CheckpointTimeline from './figures/CheckpointTimeline.astro';
import AriesPhases from './figures/AriesPhases.astro';
import InstrMix from './figures/InstrMix.astro';
import AmdahlCurves from './figures/AmdahlCurves.astro';
import MipsPitfall from './figures/MipsPitfall.astro';
import MipsFormats from './figures/MipsFormats.astro';
import AddressingModes from './figures/AddressingModes.astro';
import MemoryLayout from './figures/MemoryLayout.astro';
import StackFrames from './figures/StackFrames.astro';
import TwosWheel from './figures/TwosWheel.astro';
import RippleAdder from './figures/RippleAdder.astro';
import IeeeFormat from './figures/IeeeFormat.astro';
import FloatLine from './figures/FloatLine.astro';
import Datapath from './figures/Datapath.astro';
import InstrLatency from './figures/InstrLatency.astro';
import PipelineVsSingle from './figures/PipelineVsSingle.astro';
import StructHazard from './figures/StructHazard.astro';
import Forwarding from './figures/Forwarding.astro';
import LoadUse from './figures/LoadUse.astro';
import TwoBitPredictor from './figures/TwoBitPredictor.astro';
import MemHierarchy from './figures/MemHierarchy.astro';
import BlockPlacement from './figures/BlockPlacement.astro';
import AddressFields from './figures/AddressFields.astro';
import PageTranslation from './figures/PageTranslation.astro';
import TwoLevelTable from './figures/TwoLevelTable.astro';
import TlbFlow from './figures/TlbFlow.astro';
import Vipt from './figures/Vipt.astro';
import DiskGeometry from './figures/DiskGeometry.astro';
import RaidLayout from './figures/RaidLayout.astro';
import IoOverhead from './figures/IoOverhead.astro';
import Handshake from './figures/Handshake.astro';
import DualIssue from './figures/DualIssue.astro';
import IssueSlots from './figures/IssueSlots.astro';
import Flynn from './figures/Flynn.astro';
import MsiStates from './figures/MsiStates.astro';
import Multiplexing from './figures/Multiplexing.astro';
import StoreForward from './figures/StoreForward.astro';
import QueueDelay from './figures/QueueDelay.astro';
import Encapsulation from './figures/Encapsulation.astro';
import DeviceLayers from './figures/DeviceLayers.astro';
import DiskAccess from './figures/DiskAccess.astro';
import RaidLevels from './figures/RaidLevels.astro';

export const mdxComponents = {
  M,
  Figure,
  OJ,
  LoopTriangle,
  BigODefinition,
  GrowthChart,
  RecursionTree,
  MasterCases,
  FileVsDbms,
  ThreeSchema,
  Independence,
  DataModels,
  DbmsComponents,
  EntityAttributes,
  SchoolER,
  MinMaxNotation,
  WeakEntity,
  Specialization,
  RelationTerms,
  SuperkeyLattice,
  ForeignKeyCheck,
  DeleteActions,
  SelectProject,
  JoinAsProduct,
  OuterJoin,
  Division,
  SqlOrder,
  OnVsWhere,
  GroupHaving,
  Anomalies,
  FdDiagram,
  NormalForms,
  LossyJoin,
  BcnfTree,
  MvdSplit,
  PrimarySecondary,
  MultilevelIndex,
  BPlusTree,
  ExtendibleHash,
  ExternalSort,
  JoinCosts,
  QueryTrees,
  TxStates,
  PrecedenceGraphs,
  ScheduleClasses,
  TwoPhaseLocking,
  UndoRedo,
  CheckpointTimeline,
  AriesPhases,
  InstrMix,
  AmdahlCurves,
  MipsPitfall,
  MipsFormats,
  AddressingModes,
  MemoryLayout,
  StackFrames,
  TwosWheel,
  RippleAdder,
  IeeeFormat,
  FloatLine,
  Datapath,
  InstrLatency,
  PipelineVsSingle,
  StructHazard,
  Forwarding,
  LoadUse,
  TwoBitPredictor,
  MemHierarchy,
  BlockPlacement,
  AddressFields,
  PageTranslation,
  TwoLevelTable,
  TlbFlow,
  Vipt,
  DiskGeometry,
  RaidLayout,
  IoOverhead,
  Handshake,
  DualIssue,
  IssueSlots,
  Flynn,
  MsiStates,
  Multiplexing,
  StoreForward,
  QueueDelay,
  Encapsulation,
  DeviceLayers,
  DiskAccess,
  RaidLevels,
};
