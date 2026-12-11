import React, { useLayoutEffect, useRef, useState } from 'react';
import { Icon } from '../../shared/components/Icon.jsx';
import { recordLink } from './record-link.js';

const recordTypes = {
  character: ['person', 'Hồ sơ nhân vật'],
  event: ['calendar', 'Chi tiết sự kiện'],
  organization: ['brand', 'Hồ sơ tổ chức'],
};

function ShareRecord({ kind, id }) {
  const [status, setStatus] = useState('idle');
  const link = recordLink(kind, id);

  async function copy() {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(link);
        setStatus('copied');
        return;
      } catch { /* The visible field also works in browsers that restrict clipboard access. */ }
    }
    setStatus('manual');
  }

  return <>
    <button className="modal-share" onClick={copy} aria-label="Sao chép liên kết hồ sơ" title="Sao chép liên kết hồ sơ">
      <Icon name={status === 'copied' ? 'check' : 'link'} /><span>{status === 'copied' ? 'Đã sao chép' : 'Sao chép liên kết'}</span>
    </button>
    {status === 'copied' && <span className="sr-only" role="status">Đã sao chép liên kết hồ sơ.</span>}
    {status === 'manual' && <label className="record-share-field">Liên kết hồ sơ
      <input readOnly value={link} autoFocus onFocus={event => event.currentTarget.select()} />
    </label>}
  </>;
}

export function Modal({ recordKey, recordId, kind, label, depth, close, back, children }) {
  const dialog = useRef(null);
  const closeButton = useRef(null);
  const backdropPress = useRef(false);
  const lastRecord = useRef(null);
  const lastDepth = useRef(0);
  const scrollPositions = useRef([]);
  if (recordKey) lastRecord.current = { key: recordKey, id: recordId, kind, label, depth, children };
  const record = lastRecord.current;

  useLayoutEffect(() => {
    const element = dialog.current;
    if (recordKey) {
      if (!element.open) element.showModal();
      const position = depth < lastDepth.current ? scrollPositions.current[depth - 1] : 0;
      element.scrollTop = position || 0;
      scrollPositions.current[depth - 1] = element.scrollTop;
      closeButton.current?.focus({ preventScroll: true });
    } else if (element.open) {
      element.close();
      scrollPositions.current = [];
    }
    lastDepth.current = depth;
  }, [recordKey, depth]);

  return <dialog ref={dialog} className="modal" aria-label={record?.label} onCancel={e => { e.preventDefault(); close(); }}
    onScroll={e => { if (depth) scrollPositions.current[depth - 1] = e.currentTarget.scrollTop; }}
    onPointerDown={e => { backdropPress.current = e.target === e.currentTarget; }}
    onClick={e => { if (backdropPress.current && e.target === e.currentTarget) close(); }}>
    <div className="modal-toolbar">
      {record?.depth > 1 && <button className="modal-back" onClick={back} aria-label="Quay lại hồ sơ trước"><Icon name="arrowLeft" /><span>Quay lại</span></button>}
      {record && <span className="modal-type"><Icon name={recordTypes[record.kind][0]} />{recordTypes[record.kind][1]}</span>}
      {recordKey && <ShareRecord key={`${depth}:${recordKey}`} kind={record.kind} id={record.id} />}
      <button ref={closeButton} className="modal-close" onClick={close} aria-label="Đóng hồ sơ"><Icon name="close" /></button>
    </div>
    {record && <div className="record" key={`${record.depth}:${record.key}`}>{record.children}</div>}
  </dialog>;
}
