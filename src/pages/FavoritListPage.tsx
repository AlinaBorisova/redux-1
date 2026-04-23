import { memo, useMemo } from 'react';
import { Col, Row } from 'react-bootstrap';
import { ContactCard } from 'src/components/ContactCard';
import { useGetContactsQuery } from 'src/redux/contacts';
import { useGetFavoriteQuery } from 'src/redux/favorite';

export const FavoritListPage = memo(() => {
  const { data: contacts = [] } = useGetContactsQuery();
  const { data: favorite = [], isLoading } = useGetFavoriteQuery();

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      return favorite.some((favoriteContactId) => favoriteContactId === contact.id);
    });

  }, [contacts, favorite]);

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
