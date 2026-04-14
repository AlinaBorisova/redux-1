import { CommonPageProps } from './types';
import {memo, useEffect} from 'react';
import {Col, Row} from 'react-bootstrap';
import {GroupContactsCard} from 'src/components/GroupContactsCard';
import { AppDispatch, RootState } from 'src/redux/store';
import { fetchGroups } from 'src/redux/actionsGroups';
import { useDispatch, useSelector } from 'react-redux';

export const GroupListPage = memo<CommonPageProps>(() => {
  const groups = useSelector((state: RootState) => state.groups.groups);
  const loading = useSelector((state: RootState) => state.groups.loading);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchGroups());
  }, []);

  return (
    <Row xxl={4}>
      {loading ? <div>Loading...</div> : (
        groups.map((groupContacts) => (
        <Col key={groupContacts.id}>
            <GroupContactsCard groupContacts={groupContacts} withLink />
          </Col>
        ))
      )}
    </Row>
  );
});
