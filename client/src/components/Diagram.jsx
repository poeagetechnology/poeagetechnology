function Flow({ nodes }) {
  return (
    <ol className="relative space-y-3">
      {nodes.map((n, i) => (
        <li key={n} style={{ marginLeft: `${i * 5}%` }} className="relative w-[78%]">
          <div className={`link-shape-sm px-5 py-3 font-medium ${i === nodes.length - 1 ? 'bg-cyan text-brand-deep' : 'bg-white/10 text-white'}`}>{n}</div>
          {i < nodes.length - 1 && <span aria-hidden="true" className="absolute left-6 top-full h-3 w-px bg-cyan" />}
        </li>
      ))}
    </ol>
  )
}

function Hub({ center, nodes }) {
  const box = (n) => <li key={n} className="link-shape-sm flex min-h-14 items-center justify-center bg-white/10 px-2 py-3 text-center text-[0.93rem] font-medium">{n}</li>
  return (
    <div>
      <ul className="grid grid-cols-3 gap-2.5">{nodes.slice(0, 3).map(box)}</ul>
      <div aria-hidden="true" className="flex justify-around px-[14%]">{[0, 1, 2].map((i) => <span key={i} className="h-7 w-px bg-cyan" />)}</div>
      <p className="link-shape bg-cyan px-6 py-7 text-center font-display text-xl font-bold text-brand-deep">{center}</p>
      <div aria-hidden="true" className="flex justify-around px-[14%]">{[0, 1, 2].map((i) => <span key={i} className="h-7 w-px bg-cyan" />)}</div>
      <ul className="grid grid-cols-3 gap-2.5">{nodes.slice(3).map(box)}</ul>
    </div>
  )
}

export default function Diagram({ visual }) {
  return (
    <figure className="link-shape-lg blueprint bg-brand-deep p-6 text-white sm:p-9">
      <figcaption className="mb-6 font-display text-lg font-bold">{visual.label}</figcaption>
      {visual.type === 'flow' ? <Flow nodes={visual.nodes} /> : <Hub {...visual} />}
    </figure>
  )
}
