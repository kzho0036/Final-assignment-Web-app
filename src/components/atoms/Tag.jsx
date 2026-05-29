function Tag({ children, active = false }) {
  return (
    <span className={active ? 'tag-chip tag-chip-active' : 'tag-chip'}>
      {children}
    </span>
  );
}

export default Tag;
