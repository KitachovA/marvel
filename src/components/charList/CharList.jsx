import { useState, createRef, useEffect } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';

import Spinner from '../spinner/Spinner';
import ErrorMessage from '../errorMessage/ErrorMessage';
import useMarvelService from '../../services/MarvelService';


import './charList.scss';
import notFound from '../../resources/img/image-not-found.png'

const CharList = (props) => {
    const [charList, setCharList] = useState([]);
    const [newItemLoading, setNewItemLoading] = useState(false);
    const [offset, setOffset] = useState(0);
    const [charEnded, setCharEnded] = useState(false);

    const { loading, error, getAllCharacters } = useMarvelService();

    useEffect(() => {
        onRequest(offset, true);
    }, [])

    const onRequest = (offset, initial) => {
        initial ? setNewItemLoading(false) : setNewItemLoading(true);
        getAllCharacters(offset)
            .then(onCharListLoaded)

    }

    const onCharListLoaded = (newCharList) => {
        let ended = false;
        if (newCharList.length < 9) {
            ended = true;
        }

        setCharList(charList => [...charList, ...newCharList]);
        setNewItemLoading(newItemLoading => false);
        setOffset(offset => offset + 9);
        setCharEnded(charEnded => ended);
    }



    const focusOnItem = (ref) => {
        ref.current.classList.add("char__item_selected");
        ref.current.focus();
    };

    const blurOnItem = (ref) => {
        ref.current.classList.remove("char__item_selected");
    };


    const errorMessage = error ? <ErrorMessage /> : null;
    const spinner = loading && !newItemLoading ? <Spinner /> : null;

    const content = charList.map(({ thumbnail, name, id }, i) => {

        let imgStyle = { 'objectFit': 'cover' };
        if (thumbnail === 'http://i.annihil.us/u/prod/marvel/i/mg/b/40/image_not_available.jpg') {
            imgStyle = { 'objectFit': 'unset' };
        }

        const itemRef = createRef(null);

        return (
            <CSSTransition
                key={id}
                in={true}
                timeout={500}
                classNames="char__item"
                nodeRef={itemRef}>
                <li
                    className="char__item"
                    tabIndex={0}
                    ref={itemRef}
                    key={id}
                    onBlur={() => blurOnItem(itemRef)}
                    onClick={() => {
                        props.onCharSelected(id);
                        focusOnItem(itemRef);
                    }}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            props.onCharSelected(id);
                            focusOnItem(itemRef);
                        }
                    }}>
                    <img src={thumbnail} alt={name} style={imgStyle} onError={(e) => e.currentTarget.src = notFound} />
                    <div className="char__name">{name}</div>
                </li>
            </CSSTransition>
        )
    })

    return (
        <div className="char__list">
            {spinner}
            {errorMessage}
            <ul className="char__grid">
                <TransitionGroup component={null}>{content}</TransitionGroup>
            </ul>
            <button
                className="button button__main button__long"
                disabled={newItemLoading}
                style={{ 'display': charEnded ? 'none' : 'block' }}
                onClick={() => onRequest(offset)}>
                <div className="inner">load more</div>
            </button>
        </div>
    )
}

export default CharList;