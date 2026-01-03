export const FileUpload = ({ 
  label,
  name,
  onChange,
  accept,
  required = false,
  error,
  disabled = false,
  multiple = false,
  maxSize = 5, // MB
  preview = false
}) => {
  const [selectedFile, setSelectedFile] = React.useState(null);
  const [previewUrl, setPreviewUrl] = React.useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    
    if (file) {
      // Check file size
      if (file.size > maxSize * 1024 * 1024) {
        alert(`File size must be less than ${maxSize}MB`);
        return;
      }

      setSelectedFile(file);

      // Create preview for images
      if (preview && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviewUrl(reader.result);
        };
        reader.readAsDataURL(file);
      }

      onChange(e);
    }
  };

  const containerStyle = {
    marginBottom: '20px'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '14px',
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: '8px',
    textAlign: 'right'
  };

  const uploadAreaStyle = {
    border: `2px dashed ${error ? '#f56565' : '#cbd5e0'}`,
    borderRadius: '8px',
    padding: '30px',
    textAlign: 'center',
    cursor: disabled ? 'not-allowed' : 'pointer',
    backgroundColor: disabled ? '#f7fafc' : '#fafafa',
    transition: 'all 0.2s'
  };

  const inputStyle = {
    display: 'none'
  };

  const textStyle = {
    fontSize: '14px',
    color: '#718096',
    marginBottom: '8px'
  };

  const fileInfoStyle = {
    marginTop: '12px',
    padding: '8px 12px',
    backgroundColor: '#edf2f7',
    borderRadius: '6px',
    fontSize: '13px',
    color: '#2d3748',
    textAlign: 'right'
  };

  const previewStyle = {
    marginTop: '12px',
    maxWidth: '200px',
    maxHeight: '200px',
    borderRadius: '8px',
    objectFit: 'cover'
  };

  const errorStyle = {
    color: '#f56565',
    fontSize: '12px',
    marginTop: '6px',
    textAlign: 'right'
  };

  const inputRef = React.useRef(null);

  return (
    <div style={containerStyle}>
      {label && (
        <label style={labelStyle}>
          {label} {required && <span style={{ color: '#f56565' }}>*</span>}
        </label>
      )}
      
      <div 
        style={uploadAreaStyle}
        onClick={() => !disabled && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          e.currentTarget.style.borderColor = '#667eea';
          e.currentTarget.style.backgroundColor = '#f0f4ff';
        }}
        onDragLeave={(e) => {
          e.currentTarget.style.borderColor = '#cbd5e0';
          e.currentTarget.style.backgroundColor = '#fafafa';
        }}
        onDrop={(e) => {
          e.preventDefault();
          e.currentTarget.style.borderColor = '#cbd5e0';
          e.currentTarget.style.backgroundColor = '#fafafa';
          
          if (!disabled && e.dataTransfer.files[0]) {
            const fakeEvent = {
              target: {
                files: e.dataTransfer.files
              }
            };
            handleFileChange(fakeEvent);
          }
        }}
      >
        <input
          ref={inputRef}
          type="file"
          name={name}
          onChange={handleFileChange}
          accept={accept}
          required={required}
          disabled={disabled}
          multiple={multiple}
          style={inputStyle}
        />
        
        <div style={{ fontSize: '40px', marginBottom: '12px' }}>📁</div>
        <p style={textStyle}>
          {disabled ? '  Download isnt working' : '   click here to drag or download file    '}
        </p>
        <p style={{ fontSize: '12px', color: '#a0aec0' }}>
          الحد الأقصى لحجم الملف: {maxSize}MB
        </p>
      </div>

      {selectedFile && (
        <div style={fileInfoStyle}>
          <strong> selected file :</strong> {selectedFile.name}
          <br />
          <small>size: {(selectedFile.size / 1024 / 1024).toFixed(2)} MB</small>
        </div>
      )}

      {previewUrl && (
        <div style={{ textAlign: 'center', marginTop: '12px' }}>
          <img src={previewUrl} alt="Preview" style={previewStyle} />
        </div>
      )}

      {error && <div style={errorStyle}>{error}</div>}
    </div>
  );
};