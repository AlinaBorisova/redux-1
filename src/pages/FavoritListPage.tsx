import { memo, useEffect, useMemo } from 'react';
import { Col, Row } from 'react-bootstrap';
import { ContactCard } from 'src/components/ContactCard';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from 'src/redux/store';
import { fetchFavorite } from 'src/redux/actionsFavorite';
import { useGetContactsQuery } from 'src/redux/contacts';

export const FavoritListPage = memo(() => {
  const { data: contacts = [] } = useGetContactsQuery();
  const favorite = useSelector((state: RootState) => state.favorite.favorite);
  const loading = useSelector((state: RootState) => state.favorite.loading);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (favorite.length === 0) {
      dispatch(fetchFavorite());
    }
  }, [dispatch, favorite.length]);

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      return favorite.some((favoriteContactId) => favoriteContactId === contact.id);
    });

  }, [contacts, favorite]);

  return (
    <Row xxl={4} className="g-4">
      {loading ? <div>Loading...</div> : (
        filteredContacts.map((contact) => (
          <Col key={contact.id}>
            <ContactCard contact={contact} withLink />
          </Col>
        )))}
    </Row>
  );
})
