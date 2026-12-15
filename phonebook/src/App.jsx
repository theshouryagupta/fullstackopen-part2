import { useState, useEffect } from 'react';
import phonebookService from './services/phonebook';
import Filter from './components/Filter';
import PersonForm from './components/PersonForm';
import Person from './components/Person';
import Notification from './components/Notification';

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newContact, setNewContact] = useState({ name: '', number: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState({ type: '', message: '' });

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
        setNotification({
          type: 'success',
          message: `Added ${newContact.name}`,
        });
        setTimeout(() => setNotification({ type: '', message: '' }), 5000);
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
        phonebookService
          .updatePerson(updatedContact)
          .then((result) => {
            setPersons(
              persons.map((person) =>
                person.id === result.id ? result : person,
              ),
            );
          })
          .catch((error) => {
            setNotification({
              type: error,
              message: `Information of ${contactToUpdate.name} has already been removed from server`,
            });
            setTimeout(() => setNotification({ type: '', message: '' }), 5000);
            setPersons(
              persons.filter((person) => person.id !== contactToUpdate.id),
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
      {notification.message !== '' && (
        <Notification notification={notification} />
      )}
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
