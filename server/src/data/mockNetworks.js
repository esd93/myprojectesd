// Mock "company database" keyed by network ID.
// Swap `networkRoleService.js` for a real API client without touching callers.
export const mockNetworks = {
  'NET-1001': {
    networkId: 'NET-1001',
    companyName: 'Acme Corporation',
    roles: [
      { roleId: 'ROLE-1', title: 'Network Administrator', department: 'IT' },
      { roleId: 'ROLE-2', title: 'Security Analyst', department: 'IT Security' },
      { roleId: 'ROLE-3', title: 'Help Desk Technician', department: 'IT Support' },
    ],
  },
  'NET-1002': {
    networkId: 'NET-1002',
    companyName: 'Globex Industries',
    roles: [
      { roleId: 'ROLE-4', title: 'DevOps Engineer', department: 'Engineering' },
      { roleId: 'ROLE-5', title: 'Cloud Architect', department: 'Engineering' },
    ],
  },
  'NET-1003': {
    networkId: 'NET-1003',
    companyName: 'Initech LLC',
    roles: [
      { roleId: 'ROLE-6', title: 'Systems Engineer', department: 'Infrastructure' },
      { roleId: 'ROLE-7', title: 'Compliance Officer', department: 'Legal' },
      { roleId: 'ROLE-8', title: 'Database Administrator', department: 'IT' },
      { roleId: 'ROLE-9', title: 'IT Manager', department: 'IT' },
    ],
  },
};
