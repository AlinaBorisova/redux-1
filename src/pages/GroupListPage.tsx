import { useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import { GroupContactsCard } from 'src/components/GroupContactsCard';
import { groupsStore } from 'src/mobx/groups/store';
import { observer } from 'mobx-react-lite';

export const GroupListPage = observer(() => {
  const { groups, isLoading } = groupsStore;

  useEffect(() => {
    if (!groups.length) {
      groupsStore.get();
    }
  }, [groups.length]);

  return (
    <Row xxl={4}>
      {isLoading ? <div>Loading...</div> : (
        groups.map((groupContacts) => (
          <Col key={groupContacts.id}>
            <GroupContactsCard groupContacts={groupContacts} withLink />
          </Col>
        ))
      )}
    </Row>
  );
});
