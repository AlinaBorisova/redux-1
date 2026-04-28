import { memo, useMemo } from 'react';
import { Col, Row } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { ContactCard } from 'src/components/ContactCard';
import { Empty } from 'src/components/Empty';
import { useGetContactsQuery } from 'src/redux/contacts';

export const ContactPage = memo(() => {
  const { contactId } = useParams<{ contactId: string }>();
  const { data: contacts = [], isLoading } = useGetContactsQuery();

  const contact = useMemo(() => {
    return contacts.find(({ id }) => id === contactId);
  }, [contacts, contactId]);

  return (
    <Row xxl={3}>
      <Col className={'mx-auto'}>
        {isLoading ? <div>Loading...</div> : contact ? <ContactCard contact={contact} /> : <Empty />}
      </Col>
    </Row>
  );
});
