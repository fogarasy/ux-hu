import './SidebarBox.css';

export default function SidebarBox({ type = 'definition', title, children }) {
  return (
    <aside className={`sidebar-box sidebar-box--${type}`} role="complementary">
      {title && <h4 className="sidebar-box-title">{title}</h4>}
      <div className="sidebar-box-content">{children}</div>
    </aside>
  );
}
