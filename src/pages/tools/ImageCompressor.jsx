import React, { useState, useRef, useEffect } from 'react';
import { Image, Download, RefreshCw, Sliders, CheckCircle, AlertCircle } from 'lucide-react';

const ImageCompressor = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [originalSize, setOriginalSize] = useState(0);
    const [compressedSize, setCompressedSize] = useState(0);
    const [compressedImage, setCompressedImage] = useState(null);
    const [quality, setQuality] = useState(0.8);
    const [isProcessing, setIsProcessing] = useState(false);
    const [fileName, setFileName] = useState('');
    const fileInputRef = useRef(null);

    // Auto-Compress on Quality Change
    useEffect(() => {
        if (selectedImage) {
            const timeoutId = setTimeout(() => {
                compressImage();
            }, 50); // Small debounce for smoother UI
            return () => clearTimeout(timeoutId);
        }
    }, [quality, selectedImage]);

    const handleImageSelect = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            alert('Please select a valid image file protocol.');
            return;
        }

        setFileName(file.name);
        setOriginalSize(file.size);
        const reader = new FileReader();
        reader.onload = (event) => {
            setSelectedImage(event.target.result);
            setCompressedImage(null);
            setCompressedSize(0);
        };
        reader.readAsDataURL(file);
    };

    const compressImage = () => {
        if (!selectedImage) return;
        setIsProcessing(true);

        const img = new window.Image();
        img.src = selectedImage;
        img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            canvas.width = img.width;
            canvas.height = img.height;

            ctx.drawImage(img, 0, 0);

            // Using canvas.toBlob for compression
            canvas.toBlob(
                (blob) => {
                    if (!blob) {
                        setIsProcessing(false);
                        return;
                    }
                    const url = URL.createObjectURL(blob);
                    setCompressedImage(url);
                    setCompressedSize(blob.size);
                    setIsProcessing(false);
                },
                'image/jpeg',
                quality
            );
        };
    };

    const formatSize = (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    const downloadImage = () => {
        if (!compressedImage) return;
        const link = document.createElement('a');
        link.href = compressedImage;
        link.download = `compressed_${fileName || 'image.jpg'}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const reductionPercentage = originalSize && compressedSize 
        ? Math.round(((originalSize - compressedSize) / originalSize) * 100)
        : 0;

    return (
        <div className="animate-fade-in" style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
            <div className="glass-panel" style={{ padding: '40px', borderRadius: '24px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px' }}>
                    <div style={{ padding: '12px', background: 'var(--primary-red-dim)', borderRadius: '12px', color: 'var(--primary-red)' }}>
                        <Image size={28} />
                    </div>
                    <div>
                        <h1 style={{ color: '#fff', fontSize: '1.8rem', margin: 0, fontWeight: 900 }}>IMAGE <span style={{ color: 'var(--primary-red)' }}>COMPRESSOR</span></h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>Optimize tactical visual data for efficient uplink.</p>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth <= 768 ? '1fr' : '1fr 1fr', gap: '32px' }}>
                    {/* Input Controls */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <div 
                            onClick={() => fileInputRef.current.click()}
                            style={{
                                width: '100%',
                                height: '200px',
                                border: '2px dashed var(--primary-red-dim)',
                                borderRadius: '16px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                background: 'rgba(255,51,51,0.02)',
                                transition: 'all 0.3s',
                                textAlign: 'center',
                                padding: '20px'
                            }}
                            onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--primary-red)'; e.currentTarget.style.background = 'rgba(255,51,51,0.05)'; }}
                            onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--primary-red-dim)'; e.currentTarget.style.background = 'rgba(255,51,51,0.02)'; }}
                        >
                            {selectedImage ? (
                                <img src={selectedImage} alt="Preview" style={{ maxHeight: '100%', maxWidth: '100%', borderRadius: '8px', objectFit: 'contain' }} />
                            ) : (
                                <>
                                    <Image size={40} color="var(--primary-red)" style={{ marginBottom: '12px', opacity: 0.5 }} />
                                    <p style={{ color: 'var(--text-main)', fontWeight: 600, margin: '0 0 4px' }}>DROP IMAGE OR CLICK</p>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: 0 }}>PNG, JPG, WEBP supported</p>
                                </>
                            )}
                            <input type="file" ref={fileInputRef} onChange={handleImageSelect} accept="image/*" style={{ display: 'none' }} />
                        </div>

                        {selectedImage && (
                            <div className="glass-panel" style={{ padding: '20px', borderRadius: '16px', background: 'rgba(0,0,0,0.3)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                                    <Sliders size={18} color="var(--primary-red)" />
                                    <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600 }}>COMPRESSION PARAMETERS</span>
                                </div>
                                <div style={{ marginBottom: '15px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                        <label style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>QUALITY LEVEL</label>
                                        <span style={{ color: 'var(--primary-red)', fontWeight: 'bold' }}>{Math.round(quality * 100)}%</span>
                                    </div>
                                    <input 
                                        type="range"
                                        min="0.1"
                                        max="1.0"
                                        step="0.05"
                                        value={quality}
                                        onChange={(e) => setQuality(parseFloat(e.target.value))}
                                        style={{ width: '100%', accentColor: 'var(--primary-red)', cursor: 'pointer' }}
                                    />
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                                        <span>MAX COMPRESSION</span>
                                        <span>MAX QUALITY</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Output Results */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {compressedImage ? (
                            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div className="glass-panel" style={{ padding: '20px', borderRadius: '16px', border: '1px solid #4caf50', background: 'rgba(76,175,80,0.05)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px', color: '#4caf50' }}>
                                        <CheckCircle size={20} />
                                        <span style={{ fontWeight: 800, fontSize: '0.9rem', letterSpacing: '1px' }}>COMPRESSION SUCCESSFUL</span>
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                        <div>
                                            <p style={{ color: 'var(--text-muted)', fontSize: '0.7rem', margin: '0 0 4px' }}>ORIGINAL</p>
                                            <p style={{ color: '#fff', fontWeight: 'bold' }}>{formatSize(originalSize)}</p>
                                        </div>
                                        <div>
                                            <p style={{ color: 'var(--text-muted)', fontSize: '0.7rem', margin: '0 0 4px' }}>COMPRESSED</p>
                                            <p style={{ color: '#4caf50', fontWeight: 'bold' }}>{formatSize(compressedSize)}</p>
                                        </div>
                                    </div>
                                    <div style={{ marginTop: '15px', padding: '10px', background: 'rgba(76,175,80,0.1)', borderRadius: '8px', textAlign: 'center' }}>
                                        <span style={{ color: '#4caf50', fontWeight: 900, fontSize: '1.2rem' }}>{reductionPercentage}% SAVED</span>
                                    </div>
                                </div>

                                <div className="glass-panel" style={{ height: '200px', borderRadius: '16px', overflow: 'hidden', position: 'relative' }}>
                                    <img src={compressedImage} alt="Compressed" style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#000' }} />
                                    <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.6)', padding: '5px 10px', borderRadius: '4px', fontSize: '0.7rem', color: '#fff' }}>
                                        AFTER
                                    </div>
                                </div>

                                <button 
                                    onClick={downloadImage}
                                    className="btn-primary" 
                                    style={{ width: '100%', background: '#4caf50', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '16px' }}
                                >
                                    <Download size={20} /> DOWNLOAD OPTIMIZED IMAGE
                                </button>
                            </div>
                        ) : (
                            <div style={{ 
                                height: '100%', 
                                minHeight: '300px',
                                display: 'flex', 
                                flexDirection: 'column', 
                                alignItems: 'center', 
                                justifyContent: 'center', 
                                gap: '15px',
                                color: 'var(--text-muted)',
                                background: 'rgba(0,0,0,0.2)',
                                borderRadius: '16px',
                                border: '1px solid var(--glass-border)'
                            }}>
                                <AlertCircle size={48} style={{ opacity: 0.2 }} />
                                <p style={{ fontSize: '0.9rem', textAlign: 'center', padding: '0 40px' }}>Waiting for tactical data. Upload an image and initiate compression sequence to see metrics.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
                input[type=range]::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    height: 18px;
                    width: 18px;
                    border-radius: 50%;
                    background: var(--primary-red);
                    cursor: pointer;
                    box-shadow: 0 0 10px var(--primary-red);
                }
                .animate-spin { animation: spin 1s linear infinite; }
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
            `}</style>
        </div>
    );
};

export default ImageCompressor;
