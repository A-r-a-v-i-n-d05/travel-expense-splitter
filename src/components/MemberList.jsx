import React, { useState } from 'react';
import { db } from '../firebase';
import { ref, push, remove } from 'firebase/database';

function MemberList({ tripId, members }) {
  const [newMemberName, setNewMemberName] = useState('');

  const handleAddMember = () => {
    const trimmedName = newMemberName.trim();
    if (!trimmedName) return;
    
    const isDuplicate = members.some(m => m.name.toLowerCase() === trimmedName.toLowerCase());
    if (isDuplicate) {
        alert('A member with this name already exists.');
        return;
    }

    const membersRef = ref(db, `trips/${tripId}/members`);
    push(membersRef, { name: trimmedName });
    setNewMemberName('');
  };

  const handleRemoveMember = (memberId) => {
    if (window.confirm('Are you sure you want to remove this member? This might affect existing expenses.')) {
      const memberRef = ref(db, `trips/${tripId}/members/${memberId}`);
      remove(memberRef);
    }
  };

  return (
    <div className="card">
      <h2>Members ({members.length})</h2>
      <ul>
        {members.map(member => (
          <li key={member.id}>{member.name} <button onClick={() => handleRemoveMember(member.id)}>x</button></li>
        ))}
      </ul>
      <input type="text" value={newMemberName} onChange={e => setNewMemberName(e.target.value)} placeholder="New member name" />
      <button onClick={handleAddMember}>Add Member</button>
    </div>
  );
}

export default MemberList;