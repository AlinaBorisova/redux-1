import { useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import { ContactCard } from 'src/components/ContactCard';
import { contactsStore } from 'src/mobx/contacts/store';
import { favoritesStore } from 'src/mobx/favorite/store';
import { observer } from 'mobx-react-lite';

export const FavoritListPage = observer(() => {
  const { contacts } = contactsStore;
  const { favorite, isLoading } = favoritesStore;

  useEffect(() => {
    if (!contacts.length) {
      contactsStore.get();
    }
    if (!favorite.length) {
      favoritesStore.get();
    }
  }, [contacts.length, favorite.length]);

  const filteredContacts = contacts.filter((contact) => {
    return favorite.some((favId) => favId === contact.id);
  });

return (
  <Row xxl={4} className="g-4">
    {isLoading ? <div>Loading...</div> : (
      filteredContacts.map((contact) => (
        <Col key={contact.id}>
          <ContactCard contact={contact} withLink />
        </Col>
      )))}
  </Row>
);
})
