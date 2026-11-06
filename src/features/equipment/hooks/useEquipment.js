import { useContext } from 'react'
import { EquipmentContext } from '../EquipmentContext'
export default function useEquipment(){const value=useContext(EquipmentContext);if(!value)throw new Error('useEquipment must be used within EquipmentFeatureLayout');return value}
