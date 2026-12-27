import React, {useEffect} from 'react';
import './App.scss';
import useFirebase from './firebase';
import {useDispatch, actions, useSelector} from './redux';
import {BrowserRouter, Routes, Route, Outlet} from 'react-router-dom';

import NavMenu from './components/NavMenu';

import NeedAuthentication, {syncUserData} from './components/LoginLogout';
import Home from './components/Home';

import InvoiceList, {InvoiceView, SingleInvoiceViewer} from './components/invoice/V1';
import {OrganizationDisplay, OrganizationList, ClientOrganization, syncOrganizations} from './components/Organization';



const Layout = () => (
    <div>
        <NavMenu />
        <Outlet />
    </div>
);

const App = () => {
    const firebase = useFirebase();
    const dispatch = useDispatch();
    const session = useSelector(state => state.session);
    useEffect(
        () =>
            firebase.authStateListener(
                authUser => dispatch({type: actions.AUTH_USER_SET, payload: authUser}),
                () => dispatch({type: actions.AUTH_USER_SET})
            ),
        [firebase, dispatch]
    );
    useEffect(() => {
        if (!session) return;
        return syncUserData({firebase, dispatch, session});
    }, [firebase, dispatch, session]);
    useEffect(() => {
        if (!session) return;
        return syncOrganizations({firebase, dispatch, session});
    }, [firebase, dispatch, session]);
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path='view_single_invoice/:invoiceId' element={<SingleInvoiceViewer />} />
                    <Route element={<NeedAuthentication />}>
                        <Route path='clients' element={<ClientOrganization />} />
                        <Route path='invoices' element={<InvoiceList />} />
                        <Route path='invoices/create' element={<InvoiceView />} />
                        <Route path='organizations' element={<OrganizationList />} />
                        <Route path='organizations/create' element={<OrganizationDisplay />} />
                        <Route path='organizations/manage/:organizationId' element={<OrganizationDisplay />} />
                        {/* unknown URLs still ask visitors to sign in */}
                        <Route path='*' element={null} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    );
};

export default App;
