import { memo, useEffect, useMemo } from 'react';
import { CommonPageProps } from './types';
import { Col, Row } from 'react-bootstrap';
import { ContactCard } from 'src/components/ContactCard';
import { FilterForm, FilterFormValues } from 'src/components/FilterForm';
import { ContactDto } from 'src/types/dto/ContactDto';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from 'src/redux/store';
import { fetchContacts, contactsSetFiltersActionCreator } from 'src/redux/actions';
import { AppDispatch } from 'src/redux/store';


export const ContactListPage = memo<CommonPageProps>(({
  groupContactsState
}) => {
  const contacts = useSelector((state: RootState) => state.contacts.contacts);
  const loading = useSelector((state: RootState) => state.contacts.loading);
  const filters = useSelector((state: RootState) => state.contacts.filters);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchContacts());
  }, []);

  const filteredContacts = useMemo(() => contacts.filter((contact) => {
    const nameMatch = contact.name
      .toLowerCase()
      .includes(filters.name.toLowerCase());

    const groupMatch = !filters.groupId ||
      groupContactsState[0].find(group => group.id === filters.groupId)?.contactIds.includes(contact.id);

    return nameMatch && groupMatch;
  }), [contacts, filters]);

  const onSubmit = (fv: Partial<FilterFormValues>) => {
    dispatch(contactsSetFiltersActionCreator({
      name: fv.name || '',
      groupId: fv.groupId || ''
    }));
  }

  return (
    <Row xxl={1}>
      <Col className="mb-3">
        <FilterForm groupContactsList={groupContactsState[0]} initialValues={filters} onSubmit={onSubmit} />
      </Col>
      <Col>
        {loading ? <div>Loading...</div> : (
          <Row xxl={4} className="g-4">
            {filteredContacts.map((contact: ContactDto) => (
              <Col key={contact.id}>
                <ContactCard contact={contact} withLink />
              </Col>
            ))}
          </Row>
        )}
      </Col>
    </Row>
  );
})
