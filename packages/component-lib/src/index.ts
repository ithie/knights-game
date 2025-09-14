import Forest from './SceneElements/Forest/Forest'
import { FC } from 'react'
import Knight from './Units/Knight/Knight'
import SingleTree from './SceneElements/SingleTree/SingleTree'
import Mountain from './SceneElements/Mountain/Mountain'
import Castle from './SceneElements/Castle/Castle'
import WizardTower from './SceneElements/WizardTower/WizardTower'
import VillageTile from './SceneElements/Village/Village'
import OceanTile from './SceneElements/Ocean/Ocean'

type TileComponentType = FC<{ top: number; left: number; id: string }>

export default <Record<string, TileComponentType>>{
  F: Forest,
  T: SingleTree,
  M: Mountain,
  C: Castle,
  W: WizardTower,
  V: VillageTile,
  O: OceanTile,
  KNIGHT: Knight,
}
