import { useEffect, useMemo } from 'react';
import { Col, Row } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { ContactCard } from 'src/components/ContactCard';
import { Empty } from 'src/components/Empty';
import { contactsStore } from 'src/mobx/contacts/store';
import { observer } from 'mobx-react-lite';

export const ContactPage = observer(() => {
  const { contactId } = useParams<{ contactId: string }>();
  const { contacts, isLoading } = contactsStore;

  useEffect(() => {
    if (!contacts.length) {
      contactsStore.get();
    }
  }, [contacts.length]);

  const contact = contacts.find(({ id }) => id === contactId);

  return (
    <Row xxl={3}>
      <Col className={'mx-auto'}>
        {isLoading ? <div>Loading...</div> : contact ? <ContactCard contact={contact} /> : <Empty />}
      </Col>
    </Row>
  );
});
