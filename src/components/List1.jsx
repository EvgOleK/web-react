function List1() {
    let econom = [
        'Капитал',
        'Занимательная экономика',
        'Бухгалтерский учет в таблицах и схемах',
        'Невидимая стоимость. Как правильно оценить компанию, чтобы заработать на ее акциях',
        'Культурные коды экономики',
        'Управление цепочками поставок и логистикой – простыми словами'
    ]
    let authors = [
        'Карл Маркс',
        'Алексей Савватеев, Александр Филатов',
        'Андрей Гартвич',
        'Асват Дамодаран',
        'Александр Аузан',
        'Пол Майерсон'
    ]
    let images = [
        'https://s1-goods.ozstatic.by/480/960/806/10/10806960_0_Kapital_Karl_Marks.jpg',
        'https://s2-goods.ozstatic.by/480/963/124/101/101124963_0_Zanimatelnaya_ekonomika_Teoriya_ekonomicheskih_mehanizmov_ot_A_do_Ya_Aleksey_Savvateev_Aleksandr_Filatov.jpg',
        'https://s4-goods.ozstatic.by/2000/957/431/101/101431957_0.jpg',
        'https://s2-goods.ozstatic.by/480/422/188/101/101188422_0_Nevidimaya_stoimost_Kak_pravilno_ocenit_kompaniyu_chtobi_zarabotat_na_ee_akciyah_Asvat_Damodaran.jpg',
        'https://s4-goods.ozstatic.by/480/406/119/101/101119406_0_Kulturnie_kodi_ekonomiki_Aleksandr_Auzan.jpg',
        'https://s3-goods.ozstatic.by/480/414/112/101/101112414_0_Upravlenie_cepochkami_postavok_i_logistikoy__prostimi_slovami_Pol_Mayerson.jpg'
    ]

    return (
        <h className="list-group">
            {econom.map((title, index) => (
                <h className="list-group-item">
                    <img 
                        src={images[index]} 
                        alt={title}
                    />
                    <div>{title}</div>
                    <div>{authors[index]}</div>
                </h>
            ))}
        </h>
    )
}

export default List1