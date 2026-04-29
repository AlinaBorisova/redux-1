import { useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import { ContactCard } from 'src/components/ContactCard';
import { FilterForm, FilterFormValues } from 'src/components/FilterForm';
import { ContactDto } from 'src/types/dto/ContactDto';
import { observer } from "mobx-react-lite";
import { contactsStore } from "src/mobx/contacts/store";
import { groupsStore } from 'src/mobx/groups/store';

export const ContactListPage = observer(() => {
  const { filteredContacts, isLoading, filters } = contactsStore;
  const { groups } = groupsStore;
  
  useEffect(() => {
    contactsStore.get();
    groupsStore.get();
  }, []);

  const onSubmit = (fv: Partial<FilterFormValues>) => {
    contactsStore.setFilters(fv.name || '', fv.groupId || '');
  };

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
