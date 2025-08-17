import React from 'react';

export default function ConfirmationModal({ operation, approveOperation, approveCancel, data, Icon }) {
    return (
        <div>
            <section>
                {Icon}
                <div>
                    <p>The operation "{operation}" will be confirmed if you click "Confirm" and there is no way back.</p>
                    <div>
                        <button onClick={() => { approveOperation(data.id, data.col); }}>Confirm</button>
                        <button onClick={() => approveCancel(null)}>Cancel</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
