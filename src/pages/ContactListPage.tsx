import { memo, useEffect, useMemo } from 'react';
import { Col, Row } from 'react-bootstrap';
import { ContactCard } from 'src/components/ContactCard';
import { FilterForm, FilterFormValues } from 'src/components/FilterForm';
import { ContactDto } from 'src/types/dto/ContactDto';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from 'src/redux/store';
import { fetchContacts, contactsSetFiltersActionCreator } from 'src/redux/actionsContactsList';
import { AppDispatch } from 'src/redux/store';
import { fetchGroups } from 'src/redux/actionsGroups';


export const ContactListPage = memo(() => {
  const contacts = useSelector((state: RootState) => state.contacts.contacts);
  const groups = useSelector((state: RootState) => state.groups.groups);
  const loading = useSelector((state: RootState) => state.contacts.loading);
  const filters = useSelector((state: RootState) => state.contacts.filters);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (contacts.length === 0) {
      dispatch(fetchContacts());
    }
    if (groups.length === 0) {
      dispatch(fetchGroups());
    }
  }, [dispatch, contacts.length, groups.length]);

  const filteredContacts = useMemo(() => contacts.filter((contact) => {
    const nameMatch = contact.name
      .toLowerCase()
      .includes(filters.name.toLowerCase());

    const groupMatch = !filters.groupId ||
      groups.find(group => group.id === filters.groupId)?.contactIds.includes(contact.id);

    return nameMatch && groupMatch;
  }), [contacts, filters, groups]);

  const onSubmit = (fv: Partial<FilterFormValues>) => {
    dispatch(contactsSetFiltersActionCreator({
      name: fv.name || '',
      groupId: fv.groupId || ''
    }));
  }

  return (
    <Row xxl={1}>
      <Col className="mb-3">
        <FilterForm groupContactsList={groups} initialValues={filters} onSubmit={onSubmit} />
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
