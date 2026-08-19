import { Search } from 'lucide-react';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Subject } from '../../types/models';

export interface TaskFilterValues {
  search: string;
  status: string;
  priority: string;
  subjectId: string;
}

interface TaskFiltersProps {
  value: TaskFilterValues;
  onChange: (value: TaskFilterValues) => void;
  subjects: Subject[];
}

export function TaskFilters({ value, onChange, subjects }: TaskFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <div className="relative flex-1 sm:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-tertiary" />
        <Input
          placeholder="Buscar tarefa…"
          className="pl-9"
          value={value.search}
          onChange={(e) => onChange({ ...value, search: e.target.value })}
        />
      </div>

      <Select className="sm:w-44" value={value.status} onChange={(e) => onChange({ ...value, status: e.target.value })}>
        <option value="">Todas</option>
        <option value="PENDING">Pendentes</option>
        <option value="IN_PROGRESS">Em andamento</option>
        <option value="DONE">Concluídas</option>
        <option value="OVERDUE">Atrasadas</option>
      </Select>

      <Select className="sm:w-40" value={value.priority} onChange={(e) => onChange({ ...value, priority: e.target.value })}>
        <option value="">Toda prioridade</option>
        <option value="LOW">Baixa</option>
        <option value="MEDIUM">Média</option>
        <option value="HIGH">Alta</option>
      </Select>

      <Select className="sm:w-48" value={value.subjectId} onChange={(e) => onChange({ ...value, subjectId: e.target.value })}>
        <option value="">Todas as matérias</option>
        {subjects.map((subject) => (
          <option key={subject.id} value={subject.id}>
            {subject.name}
          </option>
        ))}
      </Select>
    </div>
  );
}
