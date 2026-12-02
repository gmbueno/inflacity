import {
  formatPct,
  formatFloors,
  formatDateKey,
} from '../data/inflationMath.js';

/**
 * Card flutuante compacto ao clicar num prédio (não é sidebar).
 */
export default function InfoPanel({ building, mode, onClose }) {
  if (!building) return null;

  const { group, stats } = building;
  const windowLabel = stats.monthsUsed === 1 ? '1 mês' : `${stats.monthsUsed} meses`;

  return (
    <section
      className="detail-card"
      id="building-details"
      aria-labelledby="building-details-name"
      onKeyDown={(event) => {
        if (event.key === 'Escape') onClose();
      }}
    >
      <div className="detail-card__row">
        <span
          className="detail-card__dot"
          style={{ background: group.color, boxShadow: `0 0 12px ${group.color}` }}
        />
        <div>
          <h2 className="detail-card__name" id="building-details-name">{group.fullName}</h2>
          <div className="detail-card__meta">
            {formatDateKey(stats.startDate)} → {formatDateKey(stats.endDate)}
            {mode === 'twelveMonths' && stats.monthsUsed > 0 && ` · ${windowLabel}`}
          </div>
        </div>
      </div>
      <div className="detail-card__pct" style={{ color: group.color }}>
        {stats.noDataYet ? '—' : formatPct(stats.inflationPct)}
      </div>
      <div className="detail-card__stats">
        <span>{formatFloors(stats.floors)} andares</span>
        {stats.lastMonthly != null && (
          <span>últ. mês {formatPct(stats.lastMonthly)}</span>
        )}
      </div>
      <button type="button" className="detail-card__close" onClick={onClose} aria-label="Fechar detalhes">
        ×
      </button>
    </section>
  );
}
