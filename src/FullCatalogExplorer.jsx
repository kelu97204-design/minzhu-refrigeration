import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { asset } from './assets.js';
import {
  bitzerCompatibleSeries,
  screwSeries,
  series4S6S,
  twoStageSeries,
} from './fullCatalog.js';

const DEFAULT_VISIBLE_ROWS = 8;

export function FullCatalogExplorer({ lang, onQuoteModel }) {
  const [tab, setTab] = useState('bitzer');
  const [query, setQuery] = useState('');
  const [subFilter, setSubFilter] = useState('ALL');
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef(null);
  const l = (en, zh) => (lang === 'zh' ? zh : en);

  const q = query.trim().toLowerCase();
  const isSearching = q.length > 0;

  const filteredBitzer = useMemo(
    () =>
      bitzerCompatibleSeries.filter((row) => {
        if (subFilter !== 'ALL' && row.subseries !== subFilter) return false;
        if (!q) return true;
        return (
          row.model.toLowerCase().includes(q) ||
          row.hpKw.toLowerCase().includes(q) ||
          String(row.cylinders).includes(q) ||
          row.footMm.toLowerCase().includes(q)
        );
      }),
    [q, subFilter],
  );

  const filteredTwoStage = useMemo(
    () =>
      twoStageSeries.filter(
        (row) =>
          !q ||
          row.model.toLowerCase().includes(q) ||
          row.family.toLowerCase().includes(q) ||
          row.hpKw.toLowerCase().includes(q),
      ),
    [q],
  );

  const filtered4S6S = useMemo(
    () =>
      series4S6S.filter(
        (row) =>
          !q ||
          row.model.toLowerCase().includes(q) ||
          `${row.hp}hp`.includes(q) ||
          `${row.cylinders}cyl`.includes(q),
      ),
    [q],
  );

  const filteredScrew = useMemo(
    () =>
      screwSeries.filter(
        (row) =>
          !q ||
          row.model.toLowerCase().includes(q) ||
          row.hpKw.toLowerCase().includes(q) ||
          row.group.toLowerCase().includes(q),
      ),
    [q],
  );

  const activeRows =
    tab === 'bitzer'
      ? filteredBitzer
      : tab === '4s6s'
        ? filtered4S6S
        : tab === 'twostage'
          ? filteredTwoStage
          : filteredScrew;

  const visibleRows =
    expanded || isSearching ? activeRows : activeRows.slice(0, DEFAULT_VISIBLE_ROWS);
  const hasMore = !isSearching && activeRows.length > DEFAULT_VISIBLE_ROWS;
  const hiddenCount = activeRows.length - DEFAULT_VISIBLE_ROWS;

  const tableClassName = [
    'table-scroll',
    hasMore ? 'table-scroll--expandable' : '',
    hasMore && !expanded ? 'table-scroll--collapsed' : '',
  ]
    .filter(Boolean)
    .join(' ');

  function handleToggleExpand() {
    if (expanded) {
      setExpanded(false);
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setExpanded(true);
    }
  }

  function renderEmptyRow(colSpan) {
    return (
      <tr>
        <td colSpan={colSpan} className="table-empty-row">
          {l('No matching models found.', '未找到匹配型号。')}
        </td>
      </tr>
    );
  }

  return (
    <div id="full-catalog" ref={sectionRef} className="full-catalog-block">
      <div className="catalog-heading">
        <div>
          <p className="eyebrow">02 / {l('COMPLETE FACTORY CATALOGUE', '全厂完整产品手册目录')}</p>
          <h2>{l('Full 71-Model Engineering Schedule', '全厂 71 款主机完整参数总库')}</h2>
        </div>
      </div>

      <p className="catalog-lead">
        {l(
          'Complete specification matrices transcribed directly from the Yuhuan Minzhu factory catalogue (2–180 HP): Bitzer-compatible single-stage, two-stage deep freeze, 4S/6S R404A rated series, and semi-hermetic screw compressors.',
          '完整收录玉环民主厂样本全系列数据（2–180 HP）：兼容型 2/4/6 缸单级活塞（31 款）、深冷双级压缩机（8 款）、4S/6S 带 R404A 标定冷量系列（10 款）及半封闭螺杆系列（22 款）。',
        )}
      </p>

      <div className="full-catalog-toolbar">
        <div className="model-filters" role="tablist" aria-label={l('Compressor family tabs', '产品大类切换')}>
          {[
            ['bitzer', l(`Single-Stage (${bitzerCompatibleSeries.length})`, `单级活塞 (${bitzerCompatibleSeries.length})`)],
            ['4s6s', l(`4S/6S R404A (${series4S6S.length})`, `4S/6S R404A (${series4S6S.length})`)],
            ['twostage', l(`Two-Stage (${twoStageSeries.length})`, `深冷双级 (${twoStageSeries.length})`)],
            ['screw', l(`Screw 20–180 HP (${screwSeries.length})`, `半封闭螺杆 (${screwSeries.length})`)],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              aria-pressed={tab === key}
              onClick={() => {
                setTab(key);
                setExpanded(false);
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <label className="model-search">
          <Search size={14} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={l('Search model or HP...', '搜型号或匹数...')}
            aria-label={l('Filter full factory catalog', '搜索完整产品库')}
          />
        </label>
      </div>

      {tab === 'bitzer' && (
        <>
          <div className="subseries-pills">
            {[
              ['ALL', l('All 31', '全部 31 款')],
              ['2-Cyl', l('2-Cyl (2–4 HP)', '2 缸 (2–4 HP)')],
              ['Small 4-Cyl', l('Small 4-Cyl (3–9 HP)', '小四缸 (3–9 HP)')],
              ['Med 4-Cyl', l('Med 4-Cyl (6–20 HP)', '中四缸 (6–20 HP)')],
              ['Large 4-Cyl', l('Large 4-Cyl (15–30 HP)', '大四缸 (15–30 HP)')],
              ['6-Cyl', l('Heavy 6-Cyl (25–50 HP)', '六缸 (25–50 HP)')],
            ].map(([k, txt]) => (
              <button
                key={k}
                type="button"
                className={subFilter === k ? 'active' : ''}
                onClick={() => {
                  setSubFilter(k);
                  setExpanded(false);
                }}
              >
                {txt}
              </button>
            ))}
          </div>

          <div className={tableClassName} tabIndex="0">
            <table>
              <thead>
                <tr>
                  <th>{l('Model', '型号')}</th>
                  <th>{l('Power (HP/kW)', '功率 (HP/kW)')}</th>
                  <th>{l('Cyl / Bore', '缸数 / 缸径')}</th>
                  <th>{l('Disp. (m³/h)', '排气量')}</th>
                  <th>{l('MCC / LRA (A)', '最大电流 / 堵转')}</th>
                  <th>{l('Discharge / Suction', '排气 / 吸气口')}</th>
                  <th>{l('Foot (mm)', '底脚 (mm)')}</th>
                  <th>{l('Net Wt', '净重')}</th>
                  <th>{l('Action', '操作')}</th>
                </tr>
              </thead>
              <tbody>
                {visibleRows.length === 0
                  ? renderEmptyRow(9)
                  : visibleRows.map((row) => (
                      <tr key={row.model}>
                        <th scope="row">
                          {row.detailSlug ? (
                            <a href={asset(`products/${row.detailSlug}/`)}>
                              {row.model} <ArrowUpRight size={13} />
                            </a>
                          ) : (
                            <span>{row.model}</span>
                          )}
                        </th>
                        <td>{row.hpKw}</td>
                        <td>{row.cylinders}C / Ø{row.boreMm}</td>
                        <td>{row.disp50.toFixed(2)}</td>
                        <td>{row.maxCurrentA}A · {row.lra}</td>
                        <td>{row.discharge} / {row.suction}</td>
                        <td>{row.footMm}</td>
                        <td>{row.weightKg} kg</td>
                        <td>
                          <button
                            type="button"
                            className="table-quote-btn"
                            onClick={() => onQuoteModel(row.model)}
                          >
                            {l('Quote', '询价')} <ArrowRight size={12} />
                          </button>
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === '4s6s' && (
        <div className={tableClassName} tabIndex="0">
          <table>
            <thead>
              <tr>
                <th>{l('Model', '型号')}</th>
                <th>{l('HP / Cyl', '匹数 / 缸数')}</th>
                <th>{l('Disp. 50/60Hz (m³/h)', '排量 50/60Hz')}</th>
                <th>{l('R404A -10°C / Cond 40°C (kW)', 'R404A -10°C/40°C (冷/功 kW)')}</th>
                <th>{l('R404A -25°C / Cond 40°C (kW)', 'R404A -25°C/40°C (冷/功 kW)')}</th>
                <th>{l('R404A -25°C / Cond 50°C (kW)', 'R404A -25°C/50°C (冷/功 kW)')}</th>
                <th>{l('Foot / Wt', '底脚 / 净重')}</th>
                <th>{l('Action', '操作')}</th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.length === 0
                ? renderEmptyRow(8)
                : visibleRows.map((row) => (
                    <tr key={row.model}>
                      <th scope="row">{row.model}</th>
                      <td>{row.hp} HP · {row.cylinders}C</td>
                      <td>{row.disp50_60}</td>
                      <td>{row.r404a_c40_e10}</td>
                      <td>{row.r404a_c40_e25}</td>
                      <td>{row.r404a_c50_e25}</td>
                      <td>{row.footMm} · {row.weightKg} kg</td>
                      <td>
                        <button
                          type="button"
                          className="table-quote-btn"
                          onClick={() => onQuoteModel(row.model)}
                        >
                          {l('Quote', '询价')} <ArrowRight size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'twostage' && (
        <div className={tableClassName} tabIndex="0">
          <table>
            <thead>
              <tr>
                <th>{l('Model', '型号')}</th>
                <th>{l('Series', '系列')}</th>
                <th>{l('Power', '名义功率')}</th>
                <th>{l('Cyl', '缸数')}</th>
                <th>{l('LP / HP Disp. (m³/h)', '低/高压排气量')}</th>
                <th>{l('MCC / LRA (A)', '最大电流 / 堵转')}</th>
                <th>{l('Dimensions (mm)', '外形尺寸 (mm)')}</th>
                <th>{l('Oil / Net Wt', '油量 / 净重')}</th>
                <th>{l('Action', '操作')}</th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.length === 0
                ? renderEmptyRow(9)
                : visibleRows.map((row) => (
                    <tr key={row.model}>
                      <th scope="row">{row.model}</th>
                      <td>{row.family}</td>
                      <td>{row.hpKw}</td>
                      <td>{row.cylinders}C</td>
                      <td>{row.dispLpHp}</td>
                      <td>{row.maxCurrentA}A · {row.lra}</td>
                      <td>{row.dimsMm}</td>
                      <td>{row.oilL}L · {row.weightKg} kg</td>
                      <td>
                        <button
                          type="button"
                          className="table-quote-btn"
                          onClick={() => onQuoteModel(row.model)}
                        >
                          {l('Quote', '询价')} <ArrowRight size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'screw' && (
        <div className={tableClassName} tabIndex="0">
          <table>
            <thead>
              <tr>
                <th>{l('Model', '型号')}</th>
                <th>{l('Frame Group', '机座组别')}</th>
                <th>{l('Power (HP / kW)', '名义功率 (HP/kW)')}</th>
                <th>{l('Capacity Control Steps', '能量调节档位')}</th>
                <th>{l('Displacement (m³/h)', '排气量')}</th>
                <th>{l('Max Current (A)', '最大电流')}</th>
                <th>{l('Max Power (kW)', '最大功耗')}</th>
                <th>{l('Starting LRA (A)', '启动/堵转电流')}</th>
                <th>{l('Action', '操作')}</th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.length === 0
                ? renderEmptyRow(9)
                : visibleRows.map((row) => (
                    <tr key={row.model}>
                      <th scope="row">{row.model}</th>
                      <td>{row.group}</td>
                      <td>{row.hpKw}</td>
                      <td>{row.capacitySteps}</td>
                      <td>{row.dispM3h}</td>
                      <td>{row.maxCurrentA} A</td>
                      <td>{row.maxPowerKw} kW</td>
                      <td>{row.lra}</td>
                      <td>
                        <button
                          type="button"
                          className="table-quote-btn"
                          onClick={() => onQuoteModel(row.model)}
                        >
                          {l('Quote', '询价')} <ArrowRight size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      )}

      {hasMore && (
        <div className="table-expand-bar">
          <button
            type="button"
            className="table-expand-btn"
            aria-expanded={expanded}
            onClick={handleToggleExpand}
          >
            {expanded ? (
              <>
                {l(`Collapse to top ${DEFAULT_VISIBLE_ROWS} models`, `收起列表（仅显示前 ${DEFAULT_VISIBLE_ROWS} 款）`)}
                <ChevronUp size={15} />
              </>
            ) : (
              <>
                {l(`Show all ${activeRows.length} models (+${hiddenCount} more)`, `展开全部 ${activeRows.length} 款（还有 ${hiddenCount} 款）`)}
                <ChevronDown size={15} />
              </>
            )}
          </button>
        </div>
      )}

      {tab === '4s6s' && (
        <p className="table-footnote">
          {l(
            'Factory test baseline (Slides 13–14): R404A, 50Hz, 20°C suction gas, 0K subcooling. Blue-zone low-temp points require cylinder head cooling fan.',
            '工厂实测基准（样本 P8–P9）：R404A · 50Hz · 吸气温度 20°C · 过冷度 0K；低温深冷工况须选配缸头冷却风机。',
          )}
        </p>
      )}
    </div>
  );
}
