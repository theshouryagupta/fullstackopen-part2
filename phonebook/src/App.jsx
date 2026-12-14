import { useState, useEffect } from 'react';
import phonebookService from './services/phonebook';

const Filter = ({ searchQuery, onChange }) => {
  return (
    <div>
      filter shown with <input value={searchQuery} onChange={onChange} />
    </div>
  );
};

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

const Person = ({ person, deletePerson }) => {
  return (
    <p>
      {person.name} {person.number}{' '}
      <button onClick={deletePerson}>Delete</button>
    </p>
  );
};

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newContact, setNewContact] = useState({ name: '', number: '' });
  const [searchQuery, setSearchQuery] = useState('');

  const filteredContacts = persons.filter((person) =>
    person.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  useEffect(() => {
    console.log('effect');
    phonebookService.getAll().then((results) => {
      setPersons(results);
    });
    console.log('fullfilled!');
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (
      persons.filter((person) => person.name === newContact.name).length === 0
    ) {
      const newContactToAdd = {
        name: newContact.name,
        number: newContact.number,
      };
      phonebookService.addContact(newContactToAdd).then((addedContact) => {
        setPersons(persons.concat(addedContact));
      });
    } else {
      if (
        confirm(
          `${newContact.name} is already added to the phonebook, replace the old number with a new one?`,
        )
      ) {
        const contactToUpdate = persons.find(
          (person) => person.name === newContact.name,
        );
        const updatedContact = {
          ...contactToUpdate,
          number: newContact.number,
        };
        phonebookService.updatePerson(updatedContact).then((result) => {
          setPersons(
            persons.map((person) =>
              person.id === result.id ? result : person,
            ),
          );
        });
      }
    }
    setNewContact({ name: '', number: '' });
  };

  const handleChangeName = (e) => {
    setNewContact((newContact) => ({ ...newContact, name: e.target.value }));
  };

  const handleChangeNumber = (e) => {
    setNewContact((newContact) => ({ ...newContact, number: e.target.value }));
  };

  const handleChangeSearch = (e) => {
    const q = e.target.value;
    setSearchQuery(q);
  };

  const deletePerson = (person) => {
    console.log(`deleting person with id ${person.id}`);
    if (confirm(`Delete ${person.name}`)) {
      phonebookService.deletePerson(person.id).then((data) => {
        setPersons(persons.filter((p) => p.id !== data.id));
      });
    }
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter search={searchQuery} onChange={handleChangeSearch} />

      <h2>add a new</h2>
      <PersonForm
        onSubmit={handleFormSubmit}
        onChangeName={handleChangeName}
        onChangeNumber={handleChangeNumber}
        newContact={newContact}
      />

      <h2>Numbers</h2>
      {filteredContacts.map((person) => (
        <Person
          key={person.name}
          person={person}
          deletePerson={() => deletePerson(person)}
        />
      ))}
    </div>
  );
};

export default App;
