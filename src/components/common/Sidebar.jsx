export const Sidebar = ({ items, activeItem, onItemClick }) => {
  const sidebarStyle = {
    width: '250px',
    backgroundColor: 'white',
    borderLeft: '1px solid #e2e8f0',
    padding: '20px',
    height: '100vh',
    position: 'sticky',
    top: '70px',
    overflowY: 'auto'
  };

  const itemStyle = (isActive) => ({
    padding: '12px 16px',
    marginBottom: '8px',
    borderRadius: '8px',
    cursor: 'pointer',
    backgroundColor: isActive ? '#667eea' : 'transparent',
    color: isActive ? 'white' : '#2d3748',
    transition: 'all 0.2s',
    fontSize: '14px',
    fontWeight: isActive ? '600' : '500'
  });

  return (
    <aside style={sidebarStyle}>
      {items.map((item, index) => (
        <div
          key={index}
          style={itemStyle(activeItem === item.id)}
          onClick={() => onItemClick(item.id)}
          onMouseEnter={(e) => {
            if (activeItem !== item.id) {
              e.currentTarget.style.backgroundColor = '#f7fafc';
            }
          }}
          onMouseLeave={(e) => {
            if (activeItem !== item.id) {
              e.currentTarget.style.backgroundColor = 'transparent';
            }
          }}
        >
          {item.icon && <span style={{ marginLeft: '8px' }}>{item.icon}</span>}
          {item.label}
        </div>
      ))}
    </aside>
  );
};