import {memo, useEffect, useMemo} from 'react';
import {CommonPageProps} from './types';
import {Col, Row} from 'react-bootstrap';
import {useParams} from 'react-router-dom';
import {GroupContactsCard} from 'src/components/GroupContactsCard';
import {Empty} from 'src/components/Empty';
import {ContactCard} from 'src/components/ContactCard';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from 'src/redux/store';
import { fetchContacts } from 'src/redux/actionsContactsList';
import { fetchGroups } from 'src/redux/actionsGroups';

export const GroupPage = memo<CommonPageProps>(() => {
  const {groupId} = useParams<{ groupId: string }>();
  const contacts = useSelector((state: RootState) => state.contacts.contacts);
  const groups = useSelector((state: RootState) => state.groups.groups);
  const loading = useSelector((state: RootState) => state.groups.loading);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchContacts());
    dispatch(fetchGroups());
  }, [dispatch]);

  const groupContacts = useMemo(() => {
    return groups.find(({id}) => id === groupId);
  }, [groups, groupId]);

  const contactsInGroup = useMemo(() => {
    return contacts.filter(({id}) => groupContacts?.contactIds.includes(id));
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
