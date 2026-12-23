import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { appUrl } from '../config/appOrigin'

export default function Login() {
    return (
        <section className="section account-entry">
            <Seo path="/login" robots="noindex, nofollow" />
            <div className="container account-entry__split">
                <div className="account-entry__card">
                    <h1 className="section__title">Anmelden</h1>
                    <p className="account-entry__lead">Wir senden Ihnen einen Anmeldelink per E-Mail. Ein Passwort brauchen Sie nicht.</p>
                    <form className="account-entry__form" method="post" action={appUrl('/login')}>
                        <input type="hidden" name="next" value="/app" />
                        <div className="form-group">
                            <label htmlFor="login-email">Geschäftliche E-Mail-Adresse</label>
                            <input id="login-email" name="email" type="email" autoComplete="email" inputMode="email" maxLength={320} required autoFocus />
                        </div>
                        <button className="btn btn--primary" type="submit">Anmeldelink anfordern</button>
                    </form>
                    <p className="account-entry__note">
                        Aus Sicherheitsgründen sehen Sie nach dem Absenden immer dieselbe Bestätigung.
                    </p>
                    <p className="account-entry__note">Schon angemeldet? <a href={appUrl('/app')}>Dashboard öffnen</a></p>
                </div>
                <aside className="account-entry__aside">
                    <h2>So geht es weiter</h2>
                    <ol>
                        <li>Sie bekommen eine E-Mail mit Ihrem Anmeldelink. Er ist 15 Minuten gültig.</li>
                        <li>Öffnen Sie den Link in diesem Browser. Sie sind dann direkt angemeldet, und Ihr Dashboard öffnet sich.</li>
                    </ol>
                    <p>Auf einem anderen Gerät bestätigen Sie die Anmeldung noch mit einem Klick.</p>
                    <h2>Noch kein Zugang?</h2>
                    <p>In der Pilotphase richten wir Ihren Zugang persönlich und kostenfrei ein.</p>
                    <p className="account-entry__links"><Link to="/#profil">Pilotzugang anfragen</Link><Link to="/#suche">Ohne Anmeldung suchen</Link></p>
                </aside>
            </div>
        </section>
    )
}
