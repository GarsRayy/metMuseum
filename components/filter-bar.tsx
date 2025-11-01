"use client"

interface Department {
  name: string
  departmentId?: number
}

interface FilterBarProps {
  departments: Department[]
  selectedDepartment: string
  onDepartmentChange: (dept: string) => void
}

export default function FilterBar({ departments, selectedDepartment, onDepartmentChange }: FilterBarProps) {
  return (
    <select
      value={selectedDepartment}
      onChange={(e) => onDepartmentChange(e.target.value)}
      className="px-4 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-card text-foreground transition-all duration-200 text-sm font-medium cursor-pointer"
    >
      <option value="">Semua Departemen</option>
      {departments.map((dept) => (
        <option key={dept.departmentId || dept.name} value={dept.departmentId || dept.name}>
          {dept.name}
        </option>
      ))}
    </select>
  )
}
