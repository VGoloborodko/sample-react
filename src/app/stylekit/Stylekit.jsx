import '../../styles/style.scss';
import { useState } from 'react';
// import Button from './buttons/Button';
// import iconAdd from '../../assets/stylekit/icons/icon_add.svg';

function Stylekit() {
  const [copiedClass, setCopiedClass] = useState(null);

  // Функция для копирования текста в буфер обмена
  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedClass(text); // Устанавливаем класс, который был скопирован
      setTimeout(() => {
        setCopiedClass(null);
      }, 2000);
    } catch (err) {
      console.error('Ошибка копирования через API:', err);
    }
  };

  // Обновленная функция для получения текста кнопки
  const getButtonText = (text) => {
    return copiedClass === text ? 'Copied' : text;
  };

  return (
    <>
      {/* <div className="all-buttons sp-t-pink">
        <div className="container">
          <div className="col">
            <h2 className="font-h2 sp-b-yellow">Buttons</h2>
            <div className="all-buttons__block">
              <Button href="#" text="Кнопка" src={iconAdd} />
            </div>
          </div>
        </div>
      </div> */}

      {/* Адаптивные шрифты */}
      <div className="all-fonts sp-t-pink">
        <div className="container">
          <div className="col">
            <h2 className="font-h2 sp-b-yellow">Fonts</h2>
            <div className="all-fonts__wrapper">
              <div className="all-fonts__font">
                <h1 className="font-h1">Заголовок H1</h1>
                <div className={`indentation-system__class font-t1 ${copiedClass === 'font-h1' ? 'copied' : ''}`} onClick={() => copyToClipboard('font-h1')}>
                  {getButtonText('font-h1')}
                </div>
              </div>

              <div className="all-fonts__font">
                <h1 className="font-h2">Заголовок Н2</h1>
                <div className={`indentation-system__class font-t1 ${copiedClass === 'font-h2' ? 'copied' : ''}`} onClick={() => copyToClipboard('font-h2')}>
                  {getButtonText('font-h2')}
                </div>
              </div>

              <div className="all-fonts__font">
                <h1 className="font-h3">Заголовок H3</h1>
                <div className={`indentation-system__class font-t1 ${copiedClass === 'font-h3' ? 'copied' : ''}`} onClick={() => copyToClipboard('font-h3')}>
                  {getButtonText('font-h3')}
                </div>
              </div>

              <div className="all-fonts__font">
                <h1 className="font-h4">Заголовок H4</h1>
                <div className={`indentation-system__class font-t1 ${copiedClass === 'font-h4' ? 'copied' : ''}`} onClick={() => copyToClipboard('font-h4')}>
                  {getButtonText('font-h4')}
                </div>
              </div>

              <div className="all-fonts__font">
                <h1 className="font-s1">Подзаголовок Subtitle1</h1>
                <div className={`indentation-system__class font-t1 ${copiedClass === 'font-s1' ? 'copied' : ''}`} onClick={() => copyToClipboard('font-s1')}>
                  {getButtonText('font-s1')}
                </div>
              </div>

              <div className="all-fonts__font">
                <h1 className="font-t1">Текст Text1</h1>
                <div className={`indentation-system__class font-t1 ${copiedClass === 'font-t1' ? 'copied' : ''}`} onClick={() => copyToClipboard('font-t1')}>
                  {getButtonText('font-t1')}
                </div>
              </div>

              <div className="all-fonts__font">
                <h1 className="font-c">Описание Caption</h1>
                <div className={`indentation-system__class font-t1 ${copiedClass === 'font-c' ? 'copied' : ''}`} onClick={() => copyToClipboard('font-c')}>
                  {getButtonText('font-c')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Цветовые адаптивные оступы */}
      <div className="indentation-system sp-v-pink">
        <div className="container">
          <div className="col">
            <h2 className="font-h2 sp-b-yellow">Indentation system</h2>
            <div className="indentation-system__wrapper">
              {/* grey */}
              <div className="indentation-system__padding-colors">
                <div className="indentation-system__color-block">
                  <div className="indentation-system__box-grey"></div>
                  <div className="indentation-system__size font-t1">4px</div>
                  <div className="indentation-system__name font-t1">Grey</div>
                </div>
                <div className="indentation-system__button-block">
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-t-grey' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-t-grey')}>
                    {getButtonText('sp-t-grey')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-b-grey' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-b-grey')}>
                    {getButtonText('sp-b-grey')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-v-grey' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-v-grey')}>
                    {getButtonText('sp-v-grey')}
                  </div>
                </div>
              </div>

              {/* dark-purple */}
              <div className="indentation-system__padding-colors">
                <div className="indentation-system__color-block">
                  <div className="indentation-system__box-dark-purple"></div>
                  <div className="indentation-system__size font-t1">8px</div>
                  <div className="indentation-system__name font-t1">Dark Purple</div>
                </div>
                <div className="indentation-system__button-block">
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-t-darkpurple' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-t-darkpurple')}>
                    {getButtonText('sp-t-dark-purple')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-b-darkpurple' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-b-darkpurple')}>
                    {getButtonText('sp-b-dark-purple')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-v-darkpurple' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-v-darkpurple')}>
                    {getButtonText('sp-v-darkpurple')}
                  </div>
                </div>
              </div>

              {/* blue */}
              <div className="indentation-system__padding-colors">
                <div className="indentation-system__color-block">
                  <div className="indentation-system__box-blue"></div>
                  <div className="indentation-system__size font-t1">12px</div>
                  <div className="indentation-system__name font-t1">Blue</div>
                </div>
                <div className="indentation-system__button-block">
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-t-blue' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-t-blue')}>
                    {getButtonText('sp-t-blue')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-b-blue' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-b-blue')}>
                    {getButtonText('sp-b-blue')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-v-blue' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-v-blue')}>
                    {getButtonText('sp-v-blue')}
                  </div>
                </div>
              </div>

              {/* light-blue */}
              <div className="indentation-system__padding-colors">
                <div className="indentation-system__color-block">
                  <div className="indentation-system__box-light-blue"></div>
                  <div className="indentation-system__size font-t1">16px</div>
                  <div className="indentation-system__name font-t1">Light blue</div>
                </div>
                <div className="indentation-system__button-block">
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-t-lightblue' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-t-lightblue')}>
                    {getButtonText('sp-t-lightblue')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-b-lightblue' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-b-lightblue')}>
                    {getButtonText('sp-b-lightblue')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-v-lightblue' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-v-lightblue')}>
                    {getButtonText('sp-v-lightblue')}
                  </div>
                </div>
              </div>

              {/* yellow */}
              <div className="indentation-system__padding-colors">
                <div className="indentation-system__color-block">
                  <div className="indentation-system__box-yellow"></div>
                  <div className="indentation-system__size font-t1">20px</div>
                  <div className="indentation-system__name font-t1">Yellow</div>
                </div>
                <div className="indentation-system__button-block">
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-t-yellow' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-t-yellow')}>
                    {getButtonText('sp-t-yellow')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-b-yellow' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-b-yellow')}>
                    {getButtonText('sp-b-yellow')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-v-yellow' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-v-yellow')}>
                    {getButtonText('sp-v-yellow')}
                  </div>
                </div>
              </div>
              {/* dark-orange */}
              <div className="indentation-system__padding-colors">
                <div className="indentation-system__color-block">
                  <div className="indentation-system__box-dark-orange"></div>
                  <div className="indentation-system__size font-t1">20px</div>
                  <div className="indentation-system__name font-t1">Dark orange</div>
                </div>
                <div className="indentation-system__button-block">
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-t-darkorange' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-t-darkorange')}>
                    {getButtonText('sp-t-dark-orange')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-b-darkorange' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-b-darkorange')}>
                    {getButtonText('sp-b-dark-orange')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-v-darkorange' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-v-darkorange')}>
                    {getButtonText('sp-v-darkorange')}
                  </div>
                </div>
              </div>

              {/* burgundy */}
              <div className="indentation-system__padding-colors">
                <div className="indentation-system__color-block">
                  <div className="indentation-system__box-burgundy"></div>
                  <div className="indentation-system__size font-t1">24px</div>
                  <div className="indentation-system__name font-t1">Burgundy</div>
                </div>
                <div className="indentation-system__button-block">
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-t-burgundy' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-t-burgundy')}>
                    {getButtonText('sp-t-burgundy')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-b-burgundy' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-b-burgundy')}>
                    {getButtonText('sp-b-burgundy')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-v-burgundy' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-v-burgundy')}>
                    {getButtonText('sp-v-burgundy')}
                  </div>
                </div>
              </div>
              {/* red */}
              <div className="indentation-system__padding-colors">
                <div className="indentation-system__color-block">
                  <div className="indentation-system__box-red"></div>
                  <div className="indentation-system__size font-t1">28px</div>
                  <div className="indentation-system__name font-t1">Red</div>
                </div>
                <div className="indentation-system__button-block">
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-t-red' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-t-red')}>
                    {getButtonText('sp-t-red')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-b-red' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-b-red')}>
                    {getButtonText('sp-b-red')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-v-red' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-v-red')}>
                    {getButtonText('sp-v-red')}
                  </div>
                </div>
              </div>

              {/* mint */}
              <div className="indentation-system__padding-colors">
                <div className="indentation-system__color-block">
                  <div className="indentation-system__box-mint"></div>
                  <div className="indentation-system__size font-t1">32px</div>
                  <div className="indentation-system__name font-t1">Mint</div>
                </div>
                <div className="indentation-system__button-block">
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-t-mint' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-t-mint')}>
                    {getButtonText('sp-t-mint')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-b-mint' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-b-mint')}>
                    {getButtonText('sp-b-mint')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-v-mint' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-v-mint')}>
                    {getButtonText('sp-v-mint')}
                  </div>
                </div>
              </div>

              {/* purple */}
              <div className="indentation-system__padding-colors">
                <div className="indentation-system__color-block">
                  <div className="indentation-system__box-purple"></div>
                  <div className="indentation-system__size font-t1">40px</div>
                  <div className="indentation-system__name font-t1">Purple</div>
                </div>
                <div className="indentation-system__button-block">
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-t-purple' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-t-purple')}>
                    {getButtonText('sp-t-purple')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-b-purple' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-b-purple')}>
                    {getButtonText('sp-b-purple')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-v-purple' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-v-purple')}>
                    {getButtonText('sp-v-purple')}
                  </div>
                </div>
              </div>
              {/* dark-blue */}
              <div className="indentation-system__padding-colors">
                <div className="indentation-system__color-block">
                  <div className="indentation-system__box-dark-blue"></div>
                  <div className="indentation-system__size font-t1">48px</div>
                  <div className="indentation-system__name font-t1">Dark blue</div>
                </div>
                <div className="indentation-system__button-block">
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-t-darkblue' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-t-darkblue')}>
                    {getButtonText('sp-t-dark-blue')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-b-darkblue' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-b-darkblue')}>
                    {getButtonText('sp-b-dark-blue')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-v-darkblue' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-v-darkblue')}>
                    {getButtonText('sp-v-darkblue')}
                  </div>
                </div>
              </div>
              {/* opacity-green */}
              <div className="indentation-system__padding-colors">
                <div className="indentation-system__color-block">
                  <div className="indentation-system__box-opacity-green"></div>
                  <div className="indentation-system__size font-t1">64px</div>
                  <div className="indentation-system__name font-t1">Opacity green</div>
                </div>
                <div className="indentation-system__button-block">
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-t-opacity-green' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-t-opacity-green')}>
                    {getButtonText('sp-t-opacity-green')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-b-opacity-green' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-b-opacity-green')}>
                    {getButtonText('sp-b-opacity-green')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-v-opacity-green' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-v-opacity-green')}>
                    {getButtonText('sp-v-opacity-green')}
                  </div>
                </div>
              </div>

              {/* green */}
              <div className="indentation-system__padding-colors">
                <div className="indentation-system__color-block">
                  <div className="indentation-system__box-green"></div>
                  <div className="indentation-system__size font-t1">64px</div>
                  <div className="indentation-system__name font-t1">Green</div>
                </div>
                <div className="indentation-system__button-block">
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-t-green' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-t-green')}>
                    {getButtonText('sp-t-green')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-b-green' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-b-green')}>
                    {getButtonText('sp-b-green')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-v-green' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-v-green')}>
                    {getButtonText('sp-v-green')}
                  </div>
                </div>
              </div>
              <div className="indentation-system__padding-colors">
                <div className="indentation-system__color-block">
                  <div className="indentation-system__box-fuchsia"></div>
                  <div className="indentation-system__size font-t1">80px</div>
                  <div className="indentation-system__name font-t1">Fuchsia</div>
                </div>
                <div className="indentation-system__button-block">
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-t-fuchsia' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-t-fuchsia')}>
                    {getButtonText('sp-t-fuchsia')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-b-fuchsia' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-b-fuchsia')}>
                    {getButtonText('sp-b-fuchsia')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-v-fuchsia' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-v-fuchsia')}>
                    {getButtonText('sp-v-fuchsia')}
                  </div>
                </div>
              </div>

              {/* pink */}
              <div className="indentation-system__padding-colors">
                <div className="indentation-system__color-block">
                  <div className="indentation-system__box-pink"></div>
                  <div className="indentation-system__size font-t1">100px</div>
                  <div className="indentation-system__name font-t1">Pink</div>
                </div>
                <div className="indentation-system__button-block">
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-t-pink' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-t-pink')}>
                    {getButtonText('sp-t-pink')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-b-pink' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-b-pink')}>
                    {getButtonText('sp-b-pink')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-v-pink' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-v-pink')}>
                    {getButtonText('sp-v-pink')}
                  </div>
                </div>
              </div>

              {/* orange */}
              <div className="indentation-system__padding-colors">
                <div className="indentation-system__color-block">
                  <div className="indentation-system__box-orange"></div>
                  <div className="indentation-system__size font-t1">150px</div>
                  <div className="indentation-system__name font-t1">Orange</div>
                </div>
                <div className="indentation-system__button-block">
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-t-orange' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-t-orange')}>
                    {getButtonText('sp-t-orange')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-b-orange' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-b-orange')}>
                    {getButtonText('sp-b-orange')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-v-orange' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-v-orange')}>
                    {getButtonText('sp-v-orange')}
                  </div>
                </div>
              </div>

              {/* pastel */}
              <div className="indentation-system__padding-colors">
                <div className="indentation-system__color-block">
                  <div className="indentation-system__box-pastel"></div>
                  <div className="indentation-system__size font-t1">200px</div>
                  <div className="indentation-system__name font-t1">Pastel</div>
                </div>
                <div className="indentation-system__button-block">
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-t-pastel' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-t-pastel')}>
                    {getButtonText('sp-t-pastel')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-b-pastel' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-b-pastel')}>
                    {getButtonText('sp-b-pastel')}
                  </div>
                  <div className={`indentation-system__class font-t1 ${copiedClass === 'sp-v-pastel' ? 'copied' : ''}`} onClick={() => copyToClipboard('sp-v-pastel')}>
                    {getButtonText('sp-v-pastel')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Stylekit;
