import Reveal from './Reveal'

export default function SectionHead({ index, title, en, note }) {
  return (
    <Reveal as="header" className="sec-head">
      <div className="sec-head-left">
        <span className="mono sec-index">{index}</span>
        <h2 className="sec-title">{title}</h2>
        <span className="mono sec-en">{en}</span>
      </div>
      {note ? <p className="sec-note">{note}</p> : null}
    </Reveal>
  )
}
