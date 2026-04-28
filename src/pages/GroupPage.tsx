import { memo, useMemo } from 'react';
import { Col, Row } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { GroupContactsCard } from 'src/components/GroupContactsCard';
import { Empty } from 'src/components/Empty';
import { ContactCard } from 'src/components/ContactCard';
import { useGetContactsQuery } from 'src/redux/contacts';
import { useGetGroupsQuery } from 'src/redux/groups';

export const GroupPage = memo(() => {
  const { groupId } = useParams<{ groupId: string }>();
  const { data: contacts = [], isLoading: contactsLoading } = useGetContactsQuery();
  const { data: groups = [], isLoading: groupsLoading } = useGetGroupsQuery();  const loading = groupsLoading || contactsLoading;

  const groupContacts = useMemo(() => {
    return groups.find(({ id }) => id === groupId);
  }, [groups, groupId]);

  const contactsInGroup = useMemo(() => {
    return contacts.filter(({ id }) => groupContacts?.contactIds.includes(id));
  }, [contacts, groupContacts]);

  return (
    <Row className="g-4">
      {loading ? <div>Loading...</div> : groupContacts ? (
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
