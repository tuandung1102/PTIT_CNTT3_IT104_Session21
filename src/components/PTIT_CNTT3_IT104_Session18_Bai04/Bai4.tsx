import React, { useState, useCallback } from 'react'

export default function Bai4() {
 
    const [selectedColor, setSelectedColor] = useState('#000000')

    const handleChangeColor = useCallback((e) => {
        setSelectedColor(e.target.value)
    }, [])

    return (
        <div>
            <p>Màu người dùng chọn: </p>
            <input 
                type="color" 
                value={selectedColor} 
                onChange={handleChangeColor}
            />
            <p>Màu hiện tại: 
                <span 
                    style={{ 
                        display: 'inline-block', 
                        width: '100px', 
                        height: '50px', 
                        backgroundColor: selectedColor 
                    }}
                ></span>
            </p>
        </div>
    )
}