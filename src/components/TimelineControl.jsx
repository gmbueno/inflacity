import { useEffect, useState } from 'react';
import { formatDateKey } from '../data/inflationMath.js';

/**
 * Seletor de data minimalista, integrado ao mundo, com reprodução automática.
 */
export default function TimelineControl({
  periods,
  endDate,
  onEndDateChange,
  mode,
  onModeChange,
}) {
  const [playing, setPlaying] = useState(false);

  const index = periods?.length ? Math.max(0, periods.indexOf(endDate)) : 0;
  const atEnd = !periods?.length || index >= periods.length - 1;

  // Pause when switching islands/datasets
  useEffect(() => {
    setPlaying(false);
  }, [periods]);

  useEffect(() => {
    if (!playing || !periods?.length) return;
    if (index >= periods.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      onEndDateChange(periods[Math.min(index + 1, periods.length - 1)]);
    }, 55);
    return () => window.clearTimeout(timer);
  }, [playing, index, periods, onEndDateChange]);

  if (!periods?.length) return null;

  const minLabel = formatDateKey(periods[0]);
  const maxLabel = formatDateKey(periods[periods.length - 1]);
  const currentLabel = formatDateKey(endDate || periods[periods.length - 1]);

  function togglePlay() {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (atEnd) {
      onEndDateChange(periods[0]);
    }
    setPlaying(true);
  }

  return (
    <div className="world-hud__timeline">
      <button
        type="button"
        className={`world-hud__play-btn${playing ? ' active' : ''}`}
        onClick={togglePlay}
        aria-label={playing ? 'Pausar linha do tempo' : 'Reproduzir evolução no tempo'}
        title={playing ? 'Pausar evolução' : 'Assistir evolução da inflação'}
        disabled={periods.length < 2}
      >
        {playing ? '❚❚' : '▶'}
      </button>
      <span className="world-hud__date-bound">{minLabel}</span>
      <div className="world-hud__slider">
        <input
          type="range"
          min={0}
          max={periods.length - 1}
          step={1}
          value={index}
          onChange={(e) => {
            setPlaying(false);
            onEndDateChange(periods[Number(e.target.value)]);
          }}
          aria-label="Data final"
          aria-valuetext={currentLabel}
        />
        <div className="world-hud__date-now">{currentLabel}</div>
      </div>
      <span className="world-hud__date-bound">{maxLabel}</span>

      <div className="world-hud__mode" role="group" aria-label="Período da inflação">
        <button
          type="button"
          className={mode === 'accumulated' ? 'active' : ''}
          aria-pressed={mode === 'accumulated'}
          onClick={() => onModeChange('accumulated')}
          title="Acumulado desde a base"
        >
          Acumulado
        </button>
        <button
          type="button"
          className={mode === 'twelveMonths' ? 'active' : ''}
          aria-pressed={mode === 'twelveMonths'}
          onClick={() => onModeChange('twelveMonths')}
          title="Últimos 12 meses"
        >
          12 meses
        </button>
      </div>
    </div>
  );
}
