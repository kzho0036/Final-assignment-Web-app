function SectionTitle({ title, intro, align = 'left' }) {
  return (
    <div
      className={
        align === 'center'
          ? 'section-title section-title-center'
          : 'section-title'
      }
    >
      <h2 className="section-title-heading">{title}</h2>
      {intro ? <p className="section-title-intro">{intro}</p> : null}
    </div>
  );
}

export default SectionTitle;
