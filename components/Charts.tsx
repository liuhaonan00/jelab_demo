import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { dailyCounts, peers, period, share, type BenchmarkProduct } from "../lib/data";

import styles from "../styles/Mindshare.module.css";

const colors = ["#285f4c", "#7583b8", "#bd8748"];
const dates = [24, 25, 26, 27, 28, 29, 30];
const compactPlot = {
  width: 640,
  height: 266,
  left: 48,
  right: 22,
  top: 18,
  bottom: 38,
};
const percentage = (value: number) => `${Number(value.toFixed(1))}%`;
const changeLabel = (value: number) => `${value > 0 ? "+" : ""}${value} pp`;

function seriesFor(product: BenchmarkProduct) {
  const group = peers(product);
  const counts = group.map((item) => dailyCounts(item));
  return group.map((item, index) => ({
    product: item,
    color: colors[index % colors.length],
    counts: counts[index],
    values: counts[index].map((count, day) => {
      const denominator = counts.reduce((sum, values) => sum + values[day], 0);
      return denominator ? (count / denominator) * 100 : 0;
    }),
  }));
}

/** All peers use the same fixed dates and 0–100% scale, including compact mode. */
export function MindshareChart({
  product,
  compact = false,
}: {
  product: BenchmarkProduct;
  compact?: boolean;
}) {
  const [selectedDay, setSelectedDay] = useState(6);
  const series = seriesFor(product);

  const svgRef = useRef<SVGSVGElement>(null);
  const [width, setWidth] = useState(compactPlot.width);
  useEffect(() => {
    if (compact || !svgRef.current) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0) setWidth(entry.contentRect.width);
    });
    observer.observe(svgRef.current);
    return () => observer.disconnect();
  }, [compact]);

  // Center each point over its date button after the 32px axis gutter.
  const halfDay = (width - 32) / (2 * dates.length);
  const plot = compact ? compactPlot : {
    width, height: Math.min(224, Math.max(160, width * 0.36)),
    left: 32 + halfDay, right: halfDay, top: 12, bottom: 8,
  };
  const plotWidth = plot.width - plot.left - plot.right;
  const plotHeight = plot.height - plot.top - plot.bottom;
  const xFor = (day: number) =>
    plot.left + (day * plotWidth) / (dates.length - 1);
  const yFor = (value: number) => plot.top + ((100 - value) * plotHeight) / 100;

  function selectDate(event: PointerEvent<SVGSVGElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width) return;
    const localX = ((event.clientX - bounds.left) / bounds.width) * plot.width;
    const day = Math.round(
      ((localX - plot.left) / plotWidth) * (dates.length - 1),
    );
    setSelectedDay(Math.max(0, Math.min(dates.length - 1, day)));
  }

  return (
    <figure
      className={`mindshare-chart${compact ? " mindshare-chart-compact" : " " + styles.detail}`}
    >
      <figcaption className="chart-heading">
        <span>Daily discussion share</span>
        <span className="muted">{period}</span>
      </figcaption>
      <div className="chart-legend" aria-label="Comparison products">
        {series.map((item) => (
          <Link
            key={item.product.id}
            href={`/products/${item.product.id}`}
            className={
              item.product.id === product.id
                ? "chart-legend-item selected"
                : "chart-legend-item"
            }
          >
            <span
              className="chart-swatch"
              style={{ backgroundColor: item.color }}
              aria-hidden="true"
            />
            {item.product.name}
          </Link>
        ))}
      </div>
      <svg
        ref={svgRef}
        className="mindshare-svg"
        viewBox={`0 0 ${plot.width} ${plot.height}`}
        role="img"
        aria-label={`${product.field} daily Mindshare comparison, November 24–30, 2026. All three products use a shared zero to one hundred percent scale. Select a date below to read the values.`}
        style={{
          display: "block",
          width: "100%",
          height: "auto",
          touchAction: "pan-y",
        }}
        onPointerMove={selectDate}
        onPointerDown={(event) => {
          selectDate(event);
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
      >
        {[0, 25, 50, 75, 100].map((value) => (
          <g key={value} className="chart-grid">
            <line
              x1={compact ? plot.left : 32}
              x2={compact ? plot.width - plot.right : width}
              y1={yFor(value)}
              y2={yFor(value)}
              stroke="#e5eae7"
              strokeWidth="1"
            />
            <text
              x={compact ? plot.left - 10 : 28}
              y={yFor(value) + 4}
              textAnchor="end"
              fill="#75827b"
              fontSize={compact ? 22 : 11}
            >
              {value}%
            </text>
          </g>
        ))}
        {compact && dates.map((date, day) => (
          <text
            key={date}
            x={xFor(day)}
            y={plot.height - 13}
            textAnchor="middle"
            fill="#75827b"
            fontSize={compact ? 22 : 11}
          >
            Nov {date}
          </text>
        ))}
        <line
          x1={xFor(selectedDay)}
          x2={xFor(selectedDay)}
          y1={plot.top}
          y2={plot.height - plot.bottom}
          stroke="#a8b6ad"
          strokeDasharray="4 4"
        />
        {series.map((item) => (
          <g key={item.product.id}>
            <polyline
              points={item.values
                .map((value, day) => `${xFor(day)},${yFor(value)}`)
                .join(" ")}
              fill="none"
              stroke={item.color}
              strokeWidth={item.product.id === product.id ? 3 : 2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <circle
              cx={xFor(selectedDay)}
              cy={yFor(item.values[selectedDay])}
              r="4"
              fill={item.color}
              stroke="#fff"
              strokeWidth="2"
            >
              <title>{`${item.product.name}: ${percentage(item.values[selectedDay])} on Nov ${dates[selectedDay]}`}</title>
            </circle>
          </g>
        ))}
      </svg>
      <div
        className="chart-date-picker"
        role="group"
        aria-label="Select a date to compare all three products"
      >
        {dates.map((date, day) => (
          <button
            type="button"
            key={date}
            aria-pressed={day === selectedDay}
            aria-label={`November ${date}, 2026`}
            className={day === selectedDay ? "active" : ""}
            onClick={() => setSelectedDay(day)}
          >
            {date}
          </button>
        ))}
      </div>
      <div className="chart-readout" aria-live="polite" aria-atomic="true">
        <div className="chart-readout-date">Nov {dates[selectedDay]}, 2026</div>
        {series.map((item) => (
          <div className="chart-readout-item" key={item.product.id}>
            <span>
              <span
                className="chart-swatch"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
              {item.product.name}
            </span>
            <strong>{percentage(item.values[selectedDay])}</strong>
            {!compact && (
              <small className="muted">
                {item.counts[selectedDay].toLocaleString("en-US")} discussions
              </small>
            )}
          </div>
        ))}
      </div>
      {!compact && (
        <div className="table-scroll">
          <table className="data-table mindshare-comparison">
            <caption>Weekly comparison</caption>
            <thead>
              <tr>
                <th scope="col">Product</th>
                <th scope="col">This week</th>
                <th scope="col">Last week</th>
                <th scope="col">Change</th>
                <th scope="col">Discussions</th>
                <th scope="col">Unique authors</th>
              </tr>
            </thead>
            <tbody>
              {series.map((item) => (
                <tr key={item.product.id} className={item.product.id === product.id ? styles.current : undefined}>
                  <th scope="row">
                    <Link href={`/products/${item.product.id}`}>
                      {item.product.name}
                    </Link>
                  </th>
                  <td>{percentage(share(item.product))}</td>
                  <td>
                    {percentage(share(item.product) - item.product.change)}
                  </td>
                  <td
                    className={
                      item.product.change > 0
                        ? "positive"
                        : item.product.change < 0
                          ? "negative"
                          : "muted"
                    }
                  >
                    {changeLabel(item.product.change)}
                  </td>
                  <td>{item.product.count.toLocaleString("en-US")}</td>
                  <td>{item.product.weeklyUniqueAuthors.toLocaleString("en-US")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="chart-scope muted">
        Fixed demo snapshot · Valid X discussions across these three{" "}
        {product.field} products only, not all of X.{" "}
        {compact
          ? ""
          : "Prior week: Nov 17–23. Snapshot: Dec 1, 2026, 12:00 Beijing. No live data."}
      </p>
    </figure>
  );
}

/** A single-product preview uses the same fixed 0–100% scale, never a rescaled minimum. */
export function Sparkline({ product }: { product: BenchmarkProduct }) {
  const item = seriesFor(product).find(
    (series) => series.product.id === product.id,
  )!;
  return (
    <svg
      className="sparkline"
      viewBox="0 0 140 42"
      width="140"
      height="42"
      role="img"
      aria-label={`${product.name} daily share, Nov 24–30, 2026: ${item.values.map(percentage).join(", ")}. Fixed 0–100% scale.`}
    >
      <line x1="4" x2="136" y1="38" y2="38" stroke="#e5eae7" />
      <polyline
        points={item.values
          .map((value, day) => `${4 + day * 22},${38 - value * 0.34}`)
          .join(" ")}
        fill="none"
        stroke={item.color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
