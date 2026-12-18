import { useState } from 'react'
import Icon from '../components/Icon.jsx'

/**
 * 손잡이(grip)로 드래그 + 위/아래 버튼으로 순서를 바꾸는 리스트.
 * 터치 기기에서는 위/아래 버튼을 사용한다.
 */
export default function Sortable({ items, getKey, onMove, renderItem, className = '' }) {
  const [armed, setArmed] = useState(-1)
  const [dragFrom, setDragFrom] = useState(-1)
  const [over, setOver] = useState(-1)

  return (
    <ul className={`sortable ${className}`}>
      {items.map((it, i) => (
        <li
          key={getKey(it, i)}
          className={`sortable-row${dragFrom === i ? ' is-dragging' : ''}${over === i && dragFrom !== i ? ' is-over' : ''}`}
          draggable={armed === i}
          onDragStart={(e) => {
            setDragFrom(i)
            e.dataTransfer.effectAllowed = 'move'
          }}
          onDragOver={(e) => {
            if (dragFrom < 0) return
            e.preventDefault()
            setOver(i)
          }}
          onDrop={(e) => {
            e.preventDefault()
            if (dragFrom >= 0) onMove(dragFrom, i)
            setDragFrom(-1)
            setOver(-1)
          }}
          onDragEnd={() => {
            setDragFrom(-1)
            setOver(-1)
            setArmed(-1)
          }}
        >
          {renderItem(it, i, {
            handle: (
              <span
                className="grip"
                title="드래그해서 순서 변경"
                onMouseDown={() => setArmed(i)}
                onMouseUp={() => setArmed(-1)}
              >
                <Icon name="grip" size={18} stroke={3} />
              </span>
            ),
            arrows: (
              <span className="arrows">
                <button type="button" disabled={i === 0} onClick={() => onMove(i, i - 1)} title="위로">
                  <Icon name="up" size={15} />
                </button>
                <button
                  type="button"
                  disabled={i === items.length - 1}
                  onClick={() => onMove(i, i + 1)}
                  title="아래로"
                >
                  <Icon name="down" size={15} />
                </button>
              </span>
            ),
          })}
        </li>
      ))}
    </ul>
  )
}
