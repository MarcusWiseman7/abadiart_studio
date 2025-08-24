import home from './pages/home';
import projects from './pages/projects';
import elPadrino from './pages/el-padrino';
import about from './pages/about';
import contact from './pages/contact';
import press from './pages/press';
import work from './pages/work';
import post from './blog/post';
import author from './blog/author';
import category from './blog/category';
import nav from './components/nav';
import logo from './components/logo';
import seo from './helpers/seo';

import blockContent from './helpers/blockContent';
import localeString from './locale/localeString';
import localeText from './locale/localeText';
import localeBlockContent from './locale/localeBlockContent';
import mainImage from './helpers/mainImage';
import imageGallery from './helpers/imageGallery';
import project from './helpers/project';

export const schemaTypes = [
    home,
    projects,
    elPadrino,
    about,
    contact,
    press,
    work,
    post,
    author,
    category,
    nav,
    logo,
    seo,
    blockContent,
    localeString,
    localeText,
    localeBlockContent,
    imageGallery,
    mainImage,
    project,
];
