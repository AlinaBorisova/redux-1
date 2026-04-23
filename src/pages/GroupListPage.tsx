import { memo } from 'react';
import { Col, Row } from 'react-bootstrap';
import { GroupContactsCard } from 'src/components/GroupContactsCard';
import { useGetGroupsQuery } from 'src/redux/groups';

export const GroupListPage = memo(() => {
  const { data: groups = [], isLoading } = useGetGroupsQuery();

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
