import { memo, useMemo } from 'react';
import { Col, Row } from 'react-bootstrap';
import { ContactCard } from 'src/components/ContactCard';
import { FilterForm, FilterFormValues } from 'src/components/FilterForm';
import { ContactDto } from 'src/types/dto/ContactDto';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from 'src/redux/store';
import { AppDispatch } from 'src/redux/store';
import { setFilters, useGetContactsQuery } from 'src/redux/contacts';
import { useGetGroupsQuery } from 'src/redux/groups';

export const ContactListPage = memo(() => {
  const { data: contacts = [], isLoading } = useGetContactsQuery();
  const { data: groups = [] } = useGetGroupsQuery();
  const filters = useSelector((state: RootState) => state.contacts.filters);
  const dispatch = useDispatch<AppDispatch>();

  const filteredContacts = useMemo(() => contacts.filter((contact) => {
    const nameMatch = contact.name
      .toLowerCase()
      .includes(filters.name.toLowerCase());

    const groupMatch = !filters.groupId ||
      groups.find(group => group.id === filters.groupId)?.contactIds.includes(contact.id);

    return nameMatch && groupMatch;
  }), [contacts, filters, groups]);

  const onSubmit = (fv: Partial<FilterFormValues>) => {
    dispatch(setFilters({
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
        {isLoading ? <div>Loading...</div> : (
          <Row xxl={4} className="g-4">
            {filteredContacts?.map((contact: ContactDto) => (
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
