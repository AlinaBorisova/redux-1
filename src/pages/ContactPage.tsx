import {FC, memo, useEffect, useMemo} from 'react';
import {CommonPageProps} from './types';
import {Col, Row} from 'react-bootstrap';
import {useParams} from 'react-router-dom';
import {ContactCard} from 'src/components/ContactCard';
import {Empty} from 'src/components/Empty';
import { AppDispatch, RootState } from 'src/redux/store';
import { useDispatch, useSelector } from 'react-redux';
import { fetchContacts } from 'src/redux/actionsContactsList';


export const ContactPage = memo<CommonPageProps>(() => {
  const {contactId} = useParams<{ contactId: string }>();
  const contacts = useSelector((state: RootState) => state.contacts.contacts);
  const loading = useSelector((state: RootState) => state.contacts.loading);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchContacts());
  }, []);

  const contact = useMemo(() => {
    return contacts.find(({id}) => id === contactId);
  }, [contacts, contactId]);

  return (
    <Row xxl={3}>
      <Col className={'mx-auto'}>
        {loading ? <div>Loading...</div> : contact ? <ContactCard contact={contact} /> : <Empty />}
      </Col>
    </Row>
  );
});
