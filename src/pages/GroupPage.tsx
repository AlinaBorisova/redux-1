import { useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GroupContactsCard } from 'src/components/GroupContactsCard';
import { Empty } from 'src/components/Empty';
import { ContactCard } from 'src/components/ContactCard';
import { observer } from 'mobx-react-lite';
import { contactsStore } from 'src/mobx/contacts/store';
import { groupsStore } from 'src/mobx/groups/store';

export const GroupPage = observer(() => {
  const { groupId } = useParams<{ groupId: string }>();
  const { groups, isLoading: groupsLoading } = groupsStore;
  const { contacts, isLoading: contactsLoading } = contactsStore;
  const isLoading = groupsLoading || contactsLoading;

  useEffect(() => {
    if (!groups.length) {
      groupsStore.get();
    }
    if (!contacts.length) {
      contactsStore.get();
    }
  }, [groups.length, contacts.length]);
  
  const groupContacts =  groups.find(({ id }) => id === groupId);
  const contactsInGroup = contacts.filter(({ id }) => groupContacts?.contactIds.includes(id));

  return (
    <Row className="g-4">
      {isLoading ? <div>Loading...</div> : groupContacts ? (
        <>
          <Col xxl={12}>
            <Row xxl={3}>
              <Col className="mx-auto">
                <GroupContactsCard groupContacts={groupContacts} />
              </Col>
            </Row>
          </Col>
          <Col>
            <Row xxl={4} className="g-4">
              {contactsInGroup.map((contact) => (
                <Col key={contact.id}>
                  <ContactCard contact={contact} withLink />
                </Col>
              ))}
            </Row>
          </Col>
        </>
      ) : <Empty />}
    </Row>
  );
});
