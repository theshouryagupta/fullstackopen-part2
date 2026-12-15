const PersonForm = ({ onSubmit, onChangeName, onChangeNumber, newContact }) => {
  return (
    <form onSubmit={onSubmit}>
      <div>
        name: <input value={newContact.name} onChange={onChangeName} required />
      </div>
      <div>
        number:{' '}
        <input value={newContact.number} onChange={onChangeNumber} required />
      </div>
      <div>
        <button type="submit">add</button>
      </div>
    </form>
  );
};

export default PersonForm;
