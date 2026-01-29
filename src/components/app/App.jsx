import { Routes, Route, BrowserRouter } from 'react-router-dom'
import { ComicsPage, MainPage, Page404, SinglePage } from '../pages';


import AppHeader from "../appHeader/AppHeader";
import SingleComicLayout from '../pages/singleComicLayout/SingleComicLayout';
import SingleCharacterLayout from '../pages/singleCharacterLayout/SingleCharacterLayout'



const App = () => {

    return (
        <BrowserRouter>
            <div className="app">
                <AppHeader />
                <main>
                    <Routes>
                        <Route path="/" element={<MainPage />} />
                        <Route path="/comics" element={<ComicsPage />} />
                        <Route path="/comics/:id" element={<SinglePage Component={SingleComicLayout} dataType='comic' />} />
                        <Route path="/characters/:id" element={<SinglePage Component={SingleCharacterLayout} dataType='character' />} />
                        <Route path='*' element={<Page404 />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    )

}


export default App;