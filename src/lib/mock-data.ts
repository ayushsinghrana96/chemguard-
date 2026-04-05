export const MOCK_CHEMICALS = [
  { id: "chem-1", name: "Hydrochloric Acid", formula: "HCl", hazardLevel: "High", quantity: 500, unit: "L", location: "Storage Alpha", status: "In Stock" },
  { id: "chem-2", name: "Sodium Hydroxide", formula: "NaOH", hazardLevel: "Medium", quantity: 200, unit: "kg", location: "Storage Beta", status: "Low Stock" },
  { id: "chem-3", name: "Ethanol", formula: "C2H5OH", hazardLevel: "Low", quantity: 1200, unit: "L", location: "Storage Gamma", status: "In Stock" },
  { id: "chem-4", name: "Sulfuric Acid", formula: "H2SO4", hazardLevel: "High", quantity: 50, unit: "L", location: "Storage Alpha", status: "Critical" },
  { id: "chem-5", name: "Acetone", formula: "C3H6O", hazardLevel: "Medium", quantity: 800, unit: "L", location: "Solvents Room", status: "In Stock" }
]

export const MOCK_SHIPMENTS = [
  { id: "ship-1", trackingNumber: "TRK-8899221", origin: "Pharma Central", destination: "Distribution Node A", status: "In Transit", driver: "Mike Ross", estimatedDelivery: new Date(Date.now() + 86400000).toISOString(), temperature: "4.2°C" },
  { id: "ship-2", trackingNumber: "TRK-5544110", origin: "Storage Beta", destination: "Quality Testing Lab", status: "Delivered", driver: "Sarah Connor", estimatedDelivery: new Date(Date.now() - 86400000).toISOString(), temperature: "22.1°C" },
  { id: "ship-3", trackingNumber: "TRK-9988776", origin: "Pharma Central", destination: "Disposal Facility", status: "Pending", driver: "John Doe", estimatedDelivery: new Date(Date.now() + 172800000).toISOString(), temperature: "N/A" }
]

export const MOCK_ALERTS = [
  { id: "alt-1", type: "Temperature Deviation", severity: "Critical", source: "Truck T-800", message: "Temperature exceeded safe threshold (8.5°C) for Payload TRK-8899221", timestamp: new Date(Date.now() - 3600000).toISOString(), status: "Active" },
  { id: "alt-2", type: "Unauthorized Access", severity: "High", source: "Storage Alpha", message: "Biometric lock failed 3 times at primary vault.", timestamp: new Date(Date.now() - 7200000).toISOString(), status: "Resolved" },
  { id: "alt-3", type: "Low Inventory", severity: "Medium", source: "Inventory System", message: "Sulfuric Acid stock dipped below critical threshold.", timestamp: new Date(Date.now() - 86400000).toISOString(), status: "Active" },
  { id: "alt-4", type: "Compliance Violation", severity: "Critical", source: "Lab B-04", message: "Unregistered handler attempted mix of volatile compounds.", timestamp: new Date(Date.now() - 96400000).toISOString(), status: "Active" }
]

export const MOCK_COMPLIANCE_LOGS = [
  { id: "c_log_001", timestamp: new Date().toISOString(), user: "Amelia Reed", action: "Batch Verification", batchId: "AN-784-K", location: "Lab B-04", status: "Verified" },
  { id: "c_log_002", timestamp: new Date(Date.now() - 3600000).toISOString(), user: "Sarah Chen", action: "Inventory Update", batchId: "SA-099-H", location: "Reagent Room", status: "Verified" },
  { id: "c_log_003", timestamp: new Date(Date.now() - 7200000).toISOString(), user: "Kenjiro Tanaka", action: "Shipment Dispatched", batchId: "SU-901-F", location: "Dispatch Bay 2", status: "Warning" },
  { id: "c_log_004", timestamp: new Date(Date.now() - 10800000).toISOString(), user: "System Bot AI", action: "Unauthorized Access Alert", batchId: "--", location: "Hazardous Storage", status: "Violation" },
]
