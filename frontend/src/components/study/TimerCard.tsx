import { useState } from 'react';
import { Play, Pause, Square } from 'lucide-react';
import { Card, CardBody } from '../ui/Card';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { useStudyTimer } from '../../hooks/useStudyTimer';
import { formatClock } from '../../utils/format';
import { Subject } from '../../types/models';

interface TimerCardProps {
  subjects: Subject[];
  onFinish: (durationSec: number, subjectId: string | null) => void;
  isSaving: boolean;
}

export function TimerCard({ subjects, onFinish, isSaving }: TimerCardProps) {
  const [subjectId, setSubjectId] = useState('');
  const timer = useStudyTimer();

  function handleFinish() {
    const durationSec = timer.finish();
    if (durationSec < 1) return;
    onFinish(durationSec, subjectId || null);
  }

  return (
    <Card>
      <CardBody className="flex flex-col items-center gap-6 py-8">
        <div className="w-full max-w-xs">
          <Select
            label="Matéria (opcional)"
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            disabled={timer.status !== 'idle'}
          >
            <option value="">Sem matéria específica</option>
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </Select>
        </div>

        <p className="font-display text-6xl font-semibold tabular-nums text-primary sm:text-7xl">
          {formatClock(timer.elapsedSeconds)}
        </p>

        <div className="flex items-center gap-3">
          {timer.status !== 'running' ? (
            <Button size="lg" onClick={timer.start}>
              <Play className="h-4 w-4" /> {timer.status === 'paused' ? 'Continuar' : 'Iniciar'}
            </Button>
          ) : (
            <Button size="lg" variant="secondary" onClick={timer.pause}>
              <Pause className="h-4 w-4" /> Pausar
            </Button>
          )}

          <Button
            size="lg"
            variant="outline"
            onClick={handleFinish}
            disabled={timer.status === 'idle' || isSaving}
            isLoading={isSaving}
          >
            <Square className="h-4 w-4" /> Finalizar
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
