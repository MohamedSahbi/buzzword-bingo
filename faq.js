// "FAQ & privacy": a self-contained bottom sheet (own texts and styles) opened from both pages: openFaq().
import { openReport } from './report.js';

// Per language: [title, report-button label, [[question, answer] x 9]]. Last item is the playful teaser.
const TXT = {
  en: ['FAQ & privacy', 'Report a problem', [
    ['How do I play a door?', 'Open today’s door and look at your card. When a phrase from your card shows up in the chat, the voice captions or the emoji riddle, tap that square fast. The faster you tap, the more points; a wrong tap costs 10. A full line is a bingo!'],
    ['Why is a door locked?', 'There is one door a day, and it opens at midnight in your calendar’s country. Tap a locked door to get a hint of what’s inside.'],
    ['How do points work?', 'You earn points for speed, +150 for a bingo, +100 for a full card, +100 for the golden star, +100 for playing on the day, plus a daily streak bonus. Only your first run of a door counts; replays are just practice.'],
    ['Teams and live rounds', 'Create a team or join one with a link or code. Everyone plays their own doors and you share a leaderboard. A live round lets you play the same door at the same moment together. Names must be unique within a team.'],
    ['Reminders', 'The 🔔 bell sends one notification when a new door opens, nothing else. Turn it off from the bell anytime. On iPhone, add the site to your Home Screen first.'],
    ['Nice or naughty?', 'A bonus game that unlocks once you’ve played today’s door. Play it as often as you like.'],
    ['Something looks broken', 'Close the app or tab completely and open it again, since updates load on a fresh start. Still broken? Use “🐞 Report a problem” below.'],
    ['Privacy', 'No account, no email, no cookies, no ads. We store only what the game needs: a random anonymous ID, the nickname you choose, your team and scores, and, only if you turn on reminders, a notification token. Settings and solo scores stay on your phone. Visits are counted anonymously with GoatCounter (no cookies, no personal data). Bug reports contain only your message, the page, your language and your browser name, and are sorted with Google’s Gemini AI, so please don’t put names or contact details in them. Teams expire after the season; leaving a team deletes your entry.'],
    ['Psst…', 'Presents are meant to be shaken. 🎁']]],
  cs: ['Časté dotazy a soukromí', 'Nahlásit problém', [
    ['Jak se hraje okénko?', 'Otevři dnešní okénko a podívej se na svou kartu. Když se fráze z karty objeví v chatu, v titulcích mluveného slova nebo v emoji hádance, rychle ťukni na to políčko. Čím rychleji, tím víc bodů; špatné ťuknutí stojí 10 bodů. Celá řada je bingo!'],
    ['Proč je okénko zamčené?', 'Každý den se otevře jedno okénko, a to o půlnoci v zemi tvého kalendáře. Ťukni na zamčené okénko a dostaneš nápovědu, co je uvnitř.'],
    ['Jak fungují body?', 'Body dostaneš za rychlost, +150 za bingo, +100 za plnou kartu, +100 za zlatou hvězdu, +100 za hru v daný den a navíc bonus za denní sérii. Počítá se jen první hra okénka; opakování je jen trénink.'],
    ['Týmy a živá kola', 'Založ tým, nebo se připoj odkazem či kódem. Každý hraje svá okénka a máte společný žebříček. V živém kole hrajete stejné okénko ve stejnou chvíli. Jména v týmu se nesmí opakovat.'],
    ['Připomenutí', 'Zvoneček 🔔 pošle jedno upozornění, když se otevře nové okénko, nic jiného. Kdykoli ho vypneš. Na iPhonu nejdřív přidej stránku na plochu.'],
    ['Hodný, nebo zlobivý?', 'Bonusová hra, která se odemkne po odehrání dnešního okénka. Hraj ji, kolikrát chceš.'],
    ['Něco nefunguje', 'Zavři aplikaci nebo kartu úplně a otevři ji znovu, aktualizace se načtou při novém startu. Pořád to nejde? Použij „🐞 Nahlásit problém“ dole.'],
    ['Soukromí', 'Žádný účet, e-mail, cookies ani reklamy. Ukládáme jen to, co hra potřebuje: náhodné anonymní ID, tebou zvolenou přezdívku, tým a body a jen když zapneš připomenutí, token pro notifikace. Nastavení a sólové body zůstávají v telefonu. Návštěvy se počítají anonymně přes GoatCounter (bez cookies a osobních údajů). Hlášení chyb obsahují jen tvou zprávu, stránku, jazyk a název prohlížeče a třídí je Google Gemini AI, takže do nich nepiš jména ani kontakty. Týmy po sezóně zanikají; opuštěním týmu se tvůj záznam smaže.'],
    ['Pssst…', 'Dárky jsou na to, aby se s nimi třáslo. 🎁']]],
  de: ['FAQ & Datenschutz', 'Problem melden', [
    ['Wie spiele ich ein Türchen?', 'Öffne das heutige Türchen und schau dir deine Karte an. Taucht eine Phrase von deiner Karte im Chat, in den Sprach-Untertiteln oder im Emoji-Rätsel auf, tippe schnell auf das Feld. Je schneller, desto mehr Punkte; ein falscher Tipp kostet 10. Eine volle Reihe ist ein Bingo!'],
    ['Warum ist ein Türchen gesperrt?', 'Es gibt ein Türchen pro Tag, und es öffnet sich um Mitternacht im Land deines Kalenders. Tipp auf ein gesperrtes Türchen, dann bekommst du einen Hinweis, was drin steckt.'],
    ['Wie funktionieren die Punkte?', 'Punkte gibt es für Tempo, +150 für ein Bingo, +100 für die volle Karte, +100 für den goldenen Stern, +100 fürs Spielen am Tag selbst und einen Bonus für deine Tagesserie. Nur dein erster Durchlauf eines Türchens zählt; Wiederholungen sind Training.'],
    ['Teams und Live-Runden', 'Erstelle ein Team oder tritt per Link oder Code bei. Jeder spielt seine eigenen Türchen, und ihr teilt euch eine Rangliste. In einer Live-Runde spielt ihr dasselbe Türchen gemeinsam zur selben Zeit. Namen müssen im Team einmalig sein.'],
    ['Erinnerungen', 'Die 🔔 schickt eine einzige Nachricht, wenn ein neues Türchen aufgeht, sonst nichts. Du kannst sie jederzeit ausschalten. Auf dem iPhone füge die Seite zuerst zum Home-Bildschirm hinzu.'],
    ['Brav oder frech?', 'Ein Bonusspiel, das sich freischaltet, sobald du das heutige Türchen gespielt hast. Spiel es, so oft du willst.'],
    ['Etwas funktioniert nicht', 'Schließ die App oder den Tab komplett und öffne sie neu, denn Updates laden beim frischen Start. Immer noch kaputt? Nutze unten „🐞 Problem melden“.'],
    ['Datenschutz', 'Kein Konto, keine E-Mail, keine Cookies, keine Werbung. Wir speichern nur, was das Spiel braucht: eine zufällige anonyme ID, deinen gewählten Spitznamen, dein Team und deine Punkte und, nur wenn du Erinnerungen einschaltest, ein Benachrichtigungs-Token. Einstellungen und Solo-Punkte bleiben auf deinem Handy. Besuche werden anonym mit GoatCounter gezählt (keine Cookies, keine personenbezogenen Daten). Fehlerberichte enthalten nur deine Nachricht, die Seite, deine Sprache und den Browsernamen und werden mit Googles Gemini-KI sortiert, schreib also bitte keine Namen oder Kontaktdaten hinein. Teams laufen nach der Saison ab; beim Verlassen eines Teams wird dein Eintrag gelöscht.'],
    ['Psst…', 'Geschenke sind zum Schütteln da. 🎁']]],
  fr: ['FAQ et confidentialité', 'Signaler un problème', [
    ['Comment jouer une case ?', 'Ouvre la case du jour et regarde ta carte. Quand une phrase de ta carte apparaît dans le chat, les sous-titres de la voix ou l’énigme en emojis, touche vite cette case. Plus tu es rapide, plus tu gagnes de points ; une erreur coûte 10. Une ligne complète, c’est un bingo !'],
    ['Pourquoi une case est-elle verrouillée ?', 'Il y a une case par jour, qui s’ouvre à minuit dans le pays de ton calendrier. Touche une case verrouillée pour avoir un indice sur ce qu’elle cache.'],
    ['Comment marchent les points ?', 'Tu gagnes des points selon ta vitesse, +150 pour un bingo, +100 pour une carte complète, +100 pour l’étoile dorée, +100 si tu joues le jour même, plus un bonus de série quotidienne. Seule ta première partie d’une case compte ; les suivantes sont de l’entraînement.'],
    ['Équipes et parties en direct', 'Crée une équipe ou rejoins-en une avec un lien ou un code. Chacun joue ses cases et vous partagez un classement. Une partie en direct permet de jouer la même case au même moment. Les noms doivent être uniques dans une équipe.'],
    ['Rappels', 'La cloche 🔔 envoie une seule notification quand une nouvelle case s’ouvre, rien d’autre. Tu peux la couper à tout moment. Sur iPhone, ajoute d’abord le site à l’écran d’accueil.'],
    ['Sage ou coquin ?', 'Un jeu bonus qui se débloque une fois la case du jour jouée. Rejoue-le autant que tu veux.'],
    ['Quelque chose ne marche pas', 'Ferme complètement l’appli ou l’onglet puis rouvre-le : les mises à jour se chargent au redémarrage. Toujours en panne ? Utilise « 🐞 Signaler un problème » ci-dessous.'],
    ['Confidentialité', 'Pas de compte, pas d’e-mail, pas de cookies, pas de pub. Nous ne gardons que ce qu’il faut au jeu : un identifiant anonyme aléatoire, le pseudo que tu choisis, ton équipe et tes scores et, seulement si tu actives les rappels, un jeton de notification. Les réglages et les scores solo restent sur ton téléphone. Les visites sont comptées anonymement avec GoatCounter (sans cookies ni données personnelles). Les signalements contiennent uniquement ton message, la page, ta langue et le nom du navigateur, et sont triés par l’IA Gemini de Google : n’y mets ni nom ni coordonnées. Les équipes expirent après la saison ; quitter une équipe supprime ton entrée.'],
    ['Psst…', 'Les cadeaux, c’est fait pour être secoués. 🎁']]],
  es: ['Preguntas frecuentes y privacidad', 'Informar de un problema', [
    ['¿Cómo juego una puerta?', 'Abre la puerta de hoy y mira tu cartón. Cuando una frase de tu cartón aparezca en el chat, en los subtítulos de la voz o en el acertijo de emojis, toca esa casilla rápido. Cuanto más rápido, más puntos; un toque equivocado resta 10. ¡Una línea completa es bingo!'],
    ['¿Por qué hay una puerta bloqueada?', 'Hay una puerta al día y se abre a medianoche en el país de tu calendario. Toca una puerta bloqueada para ver una pista de lo que hay dentro.'],
    ['¿Cómo funcionan los puntos?', 'Ganas puntos por rapidez, +150 por bingo, +100 por cartón completo, +100 por la estrella dorada, +100 por jugar el mismo día y un bonus por racha diaria. Solo cuenta tu primera partida de cada puerta; repetir es práctica.'],
    ['Equipos y rondas en vivo', 'Crea un equipo o únete con un enlace o código. Cada uno juega sus puertas y compartís un ranking. En una ronda en vivo jugáis la misma puerta a la vez. Los nombres deben ser únicos dentro del equipo.'],
    ['Recordatorios', 'La campana 🔔 envía una sola notificación cuando se abre una puerta nueva, nada más. Puedes desactivarla cuando quieras. En iPhone, primero añade el sitio a la pantalla de inicio.'],
    ['¿Bueno o travieso?', 'Un juego extra que se desbloquea cuando has jugado la puerta de hoy. Juégalo las veces que quieras.'],
    ['Algo no funciona', 'Cierra la app o la pestaña del todo y vuelve a abrirla: las actualizaciones se cargan al empezar de nuevo. ¿Sigue fallando? Usa “🐞 Informar de un problema” aquí abajo.'],
    ['Privacidad', 'Sin cuenta, sin correo, sin cookies, sin anuncios. Solo guardamos lo que el juego necesita: un ID anónimo aleatorio, el apodo que elijas, tu equipo y tus puntos y, solo si activas los recordatorios, un token de notificaciones. Los ajustes y los puntos en solitario se quedan en tu móvil. Las visitas se cuentan de forma anónima con GoatCounter (sin cookies ni datos personales). Los informes de errores incluyen solo tu mensaje, la página, tu idioma y el nombre del navegador, y los clasifica la IA Gemini de Google, así que no pongas nombres ni datos de contacto. Los equipos caducan al terminar la temporada; al salir de un equipo se borra tu registro.'],
    ['Psst…', 'Los regalos están para sacudirlos. 🎁']]],
  it: ['FAQ e privacy', 'Segnala un problema', [
    ['Come si gioca una casella?', 'Apri la casella di oggi e guarda la tua cartella. Quando una frase della cartella compare nella chat, nei sottotitoli della voce o nell’indovinello di emoji, tocca subito quel quadrato. Più sei veloce, più punti fai; un tocco sbagliato ne costa 10. Una linea completa è bingo!'],
    ['Perché una casella è bloccata?', 'C’è una casella al giorno e si apre a mezzanotte nel paese del tuo calendario. Tocca una casella bloccata per avere un indizio su cosa c’è dentro.'],
    ['Come funzionano i punti?', 'Guadagni punti con la velocità, +150 per il bingo, +100 per la cartella piena, +100 per la stella dorata, +100 se giochi nel giorno stesso e un bonus per la serie giornaliera. Conta solo la prima partita di una casella; le altre sono allenamento.'],
    ['Squadre e round live', 'Crea una squadra o unisciti con un link o un codice. Ognuno gioca le proprie caselle e avete una classifica comune. In un round live giocate la stessa casella nello stesso momento. I nomi devono essere unici nella squadra.'],
    ['Promemoria', 'La campanella 🔔 manda una sola notifica quando si apre una nuova casella, nient’altro. Puoi disattivarla quando vuoi. Su iPhone aggiungi prima il sito alla schermata Home.'],
    ['Buono o cattivo?', 'Un gioco bonus che si sblocca dopo aver giocato la casella di oggi. Giocalo quante volte vuoi.'],
    ['Qualcosa non va', 'Chiudi del tutto l’app o la scheda e riaprila: gli aggiornamenti si caricano a un nuovo avvio. Ancora problemi? Usa “🐞 Segnala un problema” qui sotto.'],
    ['Privacy', 'Niente account, niente email, niente cookie, niente pubblicità. Conserviamo solo ciò che serve al gioco: un ID anonimo casuale, il soprannome che scegli, la tua squadra e i punteggi e, solo se attivi i promemoria, un token di notifica. Impostazioni e punteggi solitari restano sul telefono. Le visite sono contate in modo anonimo con GoatCounter (senza cookie né dati personali). Le segnalazioni contengono solo il tuo messaggio, la pagina, la lingua e il nome del browser e sono smistate con l’IA Gemini di Google, quindi non scriverci nomi o recapiti. Le squadre scadono a fine stagione; uscire da una squadra cancella la tua voce.'],
    ['Psst…', 'I regali si fanno per essere scossi. 🎁']]],
  ar: ['الأسئلة الشائعة والخصوصية', 'الإبلاغ عن مشكلة', [
    ['كيف ألعب باباً؟', 'افتح باب اليوم وانظر إلى بطاقتك. عندما تظهر عبارة من بطاقتك في الدردشة أو في ترجمة الصوت أو في لغز الإيموجي، اضغط على هذا المربع بسرعة. كلما كنت أسرع حصلت على نقاط أكثر، والضغطة الخاطئة تكلّفك 10 نقاط. الصف الكامل يعني بنغو!'],
    ['لماذا الباب مقفل؟', 'هناك باب واحد كل يوم، ويُفتح عند منتصف الليل في بلد تقويمك. اضغط على الباب المقفل لتحصل على تلميح عمّا بداخله.'],
    ['كيف تُحسب النقاط؟', 'تحصل على نقاط للسرعة، و+150 للبنغو، و+100 للبطاقة الكاملة، و+100 للنجمة الذهبية، و+100 للعب في اليوم نفسه، مع مكافأة للمواظبة اليومية. تُحتسب أول مرة تلعب فيها الباب فقط، والإعادة للتدريب.'],
    ['الفِرق والجولات المباشرة', 'أنشئ فريقاً أو انضم إلى فريق برابط أو رمز. يلعب كل شخص أبوابه، وتشاركون لوحة ترتيب واحدة. في الجولة المباشرة تلعبون الباب نفسه في اللحظة نفسها معاً. يجب أن تكون الأسماء فريدة داخل الفريق.'],
    ['التذكيرات', 'جرس 🔔 يرسل إشعاراً واحداً عند فتح باب جديد، ولا شيء غير ذلك. يمكنك إيقافه من الجرس في أي وقت. على الآيفون، أضف الموقع إلى الشاشة الرئيسية أولاً.'],
    ['مطيع أم شقي؟', 'لعبة إضافية تُفتح بعد أن تلعب باب اليوم. العبها كما تشاء.'],
    ['شيء لا يعمل', 'أغلق التطبيق أو التبويب تماماً ثم افتحه من جديد، فالتحديثات تُحمَّل عند البدء من جديد. إن استمرت المشكلة فاستخدم «🐞 الإبلاغ عن مشكلة» بالأسفل.'],
    ['الخصوصية', 'بلا حساب ولا بريد إلكتروني ولا ملفات تعريف ارتباط ولا إعلانات. نحفظ فقط ما تحتاجه اللعبة: معرّفاً مجهولاً عشوائياً، والاسم المستعار الذي تختاره، وفريقك ونقاطك، ورمز الإشعارات إذا فعّلت التذكيرات فقط. تبقى الإعدادات والنقاط الفردية على هاتفك. تُحسب الزيارات دون هوية عبر GoatCounter (بلا ملفات تعريف ارتباط ولا بيانات شخصية). تحتوي بلاغات الأخطاء على رسالتك والصفحة ولغتك واسم المتصفح فقط، ويفرزها ذكاء Gemini من Google، فلا تكتب فيها أسماء أو بيانات اتصال. تنتهي الفِرق بنهاية الموسم، ومغادرة الفريق تحذف سجلّك.'],
    ['ششش…', 'الهدايا خُلقت لتُهَزّ. 🎁']]],
  'pt-BR': ['Perguntas frequentes e privacidade', 'Relatar um problema', [
    ['Como jogo uma portinha?', 'Abra a portinha de hoje e olhe sua cartela. Quando uma frase da cartela aparecer no chat, nas legendas da voz ou no enigma de emojis, toque rápido nesse quadrado. Quanto mais rápido, mais pontos; um toque errado custa 10. Uma linha completa é bingo!'],
    ['Por que uma portinha está trancada?', 'Tem uma portinha por dia, e ela abre à meia-noite no país do seu calendário. Toque numa portinha trancada para ganhar uma dica do que tem dentro.'],
    ['Como funcionam os pontos?', 'Você ganha pontos pela rapidez, +150 por bingo, +100 por cartela cheia, +100 pela estrela dourada, +100 por jogar no próprio dia e um bônus de sequência diária. Só a primeira partida de cada portinha vale; repetir é treino.'],
    ['Equipes e rodadas ao vivo', 'Crie uma equipe ou entre com um link ou código. Cada um joga suas portinhas e vocês dividem um ranking. Numa rodada ao vivo, todos jogam a mesma portinha ao mesmo tempo. Os nomes precisam ser únicos na equipe.'],
    ['Lembretes', 'O sininho 🔔 manda uma única notificação quando abre uma portinha nova, mais nada. Dá para desligar a qualquer hora. No iPhone, primeiro adicione o site à Tela de Início.'],
    ['Bonzinho ou levado?', 'Um jogo bônus que libera depois que você joga a portinha de hoje. Jogue quantas vezes quiser.'],
    ['Algo parece quebrado', 'Feche o app ou a aba por completo e abra de novo, porque as atualizações carregam numa abertura nova. Continua com problema? Use “🐞 Relatar um problema” logo abaixo.'],
    ['Privacidade', 'Sem conta, sem e-mail, sem cookies, sem anúncios. Guardamos só o que o jogo precisa: um ID anônimo aleatório, o apelido que você escolhe, sua equipe e pontuação e, só se você ativar os lembretes, um token de notificação. Configurações e pontos solo ficam no seu celular. As visitas são contadas de forma anônima com o GoatCounter (sem cookies nem dados pessoais). Os relatos de problemas levam só sua mensagem, a página, seu idioma e o nome do navegador, e são organizados pela IA Gemini do Google, então não coloque nomes nem contatos. As equipes expiram após a temporada; sair de uma equipe apaga seu registro.'],
    ['Psiu…', 'Presente é pra ser sacudido. 🎁']]],
  'pt-PT': ['Perguntas frequentes e privacidade', 'Reportar um problema', [
    ['Como jogo uma janelinha?', 'Abre a janelinha de hoje e olha para o teu cartão. Quando uma frase do cartão aparecer no chat, nas legendas da voz ou no enigma de emojis, toca depressa nesse quadrado. Quanto mais depressa, mais pontos; um toque errado custa 10. Uma linha completa é bingo!'],
    ['Porque está uma janelinha bloqueada?', 'Há uma janelinha por dia e abre à meia-noite no país do teu calendário. Toca numa janelinha bloqueada para teres uma pista do que lá está.'],
    ['Como funcionam os pontos?', 'Ganhas pontos pela rapidez, +150 por bingo, +100 por cartão cheio, +100 pela estrela dourada, +100 por jogar no próprio dia e um bónus de sequência diária. Só conta a tua primeira jogada de cada janelinha; repetir é treino.'],
    ['Equipas e rondas ao vivo', 'Cria uma equipa ou junta-te com um link ou código. Cada um joga as suas janelinhas e partilhais uma tabela de classificação. Numa ronda ao vivo jogam a mesma janelinha ao mesmo tempo. Os nomes têm de ser únicos na equipa.'],
    ['Lembretes', 'O sino 🔔 envia uma única notificação quando abre uma janelinha nova, mais nada. Podes desligá-lo quando quiseres. No iPhone, adiciona primeiro o site ao ecrã principal.'],
    ['Bem-comportado ou marreta?', 'Um jogo bónus que desbloqueia depois de jogares a janelinha de hoje. Joga quantas vezes quiseres.'],
    ['Algo parece avariado', 'Fecha por completo a app ou o separador e abre de novo, porque as atualizações carregam num arranque novo. Continua mal? Usa “🐞 Reportar um problema” em baixo.'],
    ['Privacidade', 'Sem conta, sem e-mail, sem cookies, sem anúncios. Guardamos só o que o jogo precisa: um ID anónimo aleatório, a alcunha que escolhes, a tua equipa e pontuação e, só se ativares os lembretes, um token de notificação. As definições e os pontos a solo ficam no teu telemóvel. As visitas são contadas anonimamente com o GoatCounter (sem cookies nem dados pessoais). Os reportes levam só a tua mensagem, a página, o teu idioma e o nome do navegador, e são organizados pela IA Gemini da Google, por isso não coloques nomes nem contactos. As equipas expiram no fim da temporada; sair de uma equipa apaga o teu registo.'],
    ['Psst…', 'Os presentes são para abanar. 🎁']]],
  ja: ['よくある質問とプライバシー', '問題を報告', [
    ['ドアはどう遊ぶの？', '今日のドアを開いて、自分のカードを見てください。カードの言葉がチャットや音声の字幕、絵文字クイズに出てきたら、そのマスをすばやくタップ。早いほど高得点で、まちがえると10点引かれます。1列そろえばビンゴです！'],
    ['ドアが閉まっているのはなぜ？', 'ドアは1日1つで、カレンダーの国の午前0時に開きます。閉まっているドアをタップすると、中身のヒントが見られます。'],
    ['ポイントの仕組みは？', 'スピードでポイントがもらえ、ビンゴで+150、カード全部で+100、金の星で+100、当日に遊ぶと+100、さらに毎日続けるボーナスもあります。カウントされるのは各ドアの最初の1回だけで、2回目以降は練習です。'],
    ['チームとライブラウンド', 'チームを作るか、リンクやコードで参加します。ドアはそれぞれ遊び、ランキングはみんなで共有。ライブラウンドでは同じドアを同じタイミングで一緒に遊べます。チーム内で名前はかぶれません。'],
    ['リマインダー', '🔔ベルをオンにすると、新しいドアが開いたときに1回だけ通知します。それ以外は送りません。ベルからいつでもオフにできます。iPhoneでは先にサイトをホーム画面に追加してください。'],
    ['いい子？わるい子？', '今日のドアを遊ぶと解放されるおまけゲームです。何度でも遊べます。'],
    ['うまく動かないときは', 'アプリやタブを完全に閉じてから開き直してください。更新は起動し直したときに読み込まれます。それでも直らなければ、下の「🐞 問題を報告」をどうぞ。'],
    ['プライバシー', 'アカウント、メール、Cookie、広告はありません。保存するのはゲームに必要なものだけ：ランダムな匿名ID、あなたが決めたニックネーム、チームとスコア、そしてリマインダーをオンにした場合のみ通知トークンです。設定とひとり用スコアはスマホの中にだけ残ります。訪問数はGoatCounterで匿名集計します（Cookieも個人データもなし）。不具合報告に含まれるのはメッセージ、ページ、言語、ブラウザ名だけで、GoogleのGemini AIで振り分けます。名前や連絡先は書かないでください。チームはシーズン終了で期限切れになり、チームを抜けると自分の記録は削除されます。'],
    ['しーっ…', 'プレゼントは振ってみるものです。🎁']]],
  ko: ['자주 묻는 질문 & 개인정보', '문제 신고', [
    ['문은 어떻게 플레이하나요?', '오늘의 문을 열고 내 카드를 보세요. 카드에 있는 문구가 채팅, 음성 자막, 이모지 수수께끼에 나오면 그 칸을 빠르게 누르세요. 빠를수록 점수가 높고, 잘못 누르면 10점이 깎여요. 한 줄을 완성하면 빙고예요!'],
    ['문이 왜 잠겨 있나요?', '문은 하루에 하나씩, 내 달력 나라의 자정에 열려요. 잠긴 문을 누르면 안에 뭐가 있는지 힌트를 볼 수 있어요.'],
    ['점수는 어떻게 계산돼요?', '속도에 따라 점수를 받고, 빙고 +150, 카드 전체 +100, 황금 별 +100, 당일 플레이 +100, 그리고 매일 이어가는 보너스가 있어요. 각 문의 첫 플레이만 점수로 인정되고, 다시 하는 건 연습이에요.'],
    ['팀과 라이브 라운드', '팀을 만들거나 링크 또는 코드로 참여하세요. 각자 자기 문을 플레이하고 순위표는 함께 봐요. 라이브 라운드에서는 같은 문을 같은 시간에 함께 플레이해요. 팀 안에서 이름은 겹치면 안 돼요.'],
    ['알림', '🔔 벨을 켜면 새 문이 열릴 때 알림이 딱 한 번 와요. 다른 알림은 없어요. 벨에서 언제든 끌 수 있어요. 아이폰은 먼저 사이트를 홈 화면에 추가하세요.'],
    ['착한 아이? 나쁜 아이?', '오늘의 문을 플레이하면 열리는 보너스 게임이에요. 몇 번이든 즐기세요.'],
    ['뭔가 이상해요', '앱이나 탭을 완전히 닫았다가 다시 열어 보세요. 업데이트는 새로 시작할 때 불러와요. 그래도 안 되면 아래의 “🐞 문제 신고”를 이용해 주세요.'],
    ['개인정보', '계정, 이메일, 쿠키, 광고가 없어요. 게임에 꼭 필요한 것만 저장해요. 무작위 익명 ID, 내가 정한 닉네임, 팀과 점수, 그리고 알림을 켰을 때만 알림 토큰이에요. 설정과 혼자 하기 점수는 내 폰에만 남아요. 방문 수는 GoatCounter로 익명 집계해요(쿠키와 개인 정보 없음). 문제 신고에는 메시지, 페이지, 언어, 브라우저 이름만 담기고 Google의 Gemini AI로 분류해요. 이름이나 연락처는 적지 마세요. 팀은 시즌이 끝나면 만료되고, 팀을 나가면 내 기록이 삭제돼요.'],
    ['쉿…', '선물은 흔들어 보라고 있는 거예요. 🎁']]],
  hi: ['अक्सर पूछे सवाल और गोपनीयता', 'समस्या बताएँ', [
    ['दरवाज़ा कैसे खेलें?', 'आज का दरवाज़ा खोलें और अपना कार्ड देखें। जब कार्ड का कोई वाक्यांश चैट, आवाज़ के कैप्शन या इमोजी पहेली में दिखे, तो उस खाने को जल्दी से टैप करें। जितनी तेज़ी, उतने ज़्यादा पॉइंट; गलत टैप पर 10 कटते हैं। पूरी लाइन भर गई तो बिंगो!'],
    ['दरवाज़ा बंद क्यों है?', 'हर दिन एक दरवाज़ा खुलता है, और वह आपके कैलेंडर वाले देश में आधी रात को खुलता है। बंद दरवाज़े पर टैप करें, अंदर क्या है उसका इशारा मिलेगा।'],
    ['पॉइंट कैसे मिलते हैं?', 'तेज़ी के पॉइंट मिलते हैं, बिंगो पर +150, पूरा कार्ड भरने पर +100, सुनहरे सितारे पर +100, उसी दिन खेलने पर +100 और रोज़ खेलते रहने का बोनस। हर दरवाज़े की सिर्फ़ पहली बार की बारी गिनी जाती है; दोबारा खेलना अभ्यास है।'],
    ['टीम और लाइव राउंड', 'टीम बनाएँ या लिंक या कोड से जुड़ें। सब अपने-अपने दरवाज़े खेलते हैं और लीडरबोर्ड साझा रहता है। लाइव राउंड में सब एक ही दरवाज़ा एक ही समय पर साथ खेलते हैं। टीम में हर नाम अलग होना चाहिए।'],
    ['रिमाइंडर', '🔔 घंटी नया दरवाज़ा खुलने पर बस एक नोटिफ़िकेशन भेजती है, और कुछ नहीं। इसे घंटी से कभी भी बंद कर सकते हैं। iPhone पर पहले साइट को होम स्क्रीन पर जोड़ें।'],
    ['अच्छे या शरारती?', 'एक बोनस गेम, जो आज का दरवाज़ा खेलने के बाद खुलता है। जितनी बार चाहें खेलें।'],
    ['कुछ ठीक नहीं चल रहा', 'ऐप या टैब को पूरी तरह बंद करके दोबारा खोलें, क्योंकि अपडेट नई शुरुआत पर लोड होते हैं। फिर भी दिक्कत हो तो नीचे “🐞 समस्या बताएँ” इस्तेमाल करें।'],
    ['गोपनीयता', 'कोई खाता नहीं, ईमेल नहीं, कुकीज़ नहीं, विज्ञापन नहीं। हम सिर्फ़ वही रखते हैं जो गेम को चाहिए: एक रैंडम गुमनाम आईडी, आपका चुना हुआ उपनाम, आपकी टीम और स्कोर, और सिर्फ़ रिमाइंडर चालू करने पर एक नोटिफ़िकेशन टोकन। सेटिंग और अकेले खेले स्कोर आपके फ़ोन में ही रहते हैं। विज़िट GoatCounter से गुमनाम रूप से गिने जाते हैं (कुकीज़ या निजी डेटा नहीं)। बग रिपोर्ट में सिर्फ़ आपका संदेश, पेज, भाषा और ब्राउज़र का नाम होता है, और उन्हें Google के Gemini AI से छाँटा जाता है, इसलिए उनमें नाम या संपर्क विवरण न लिखें। सीज़न के बाद टीमें खत्म हो जाती हैं; टीम छोड़ने पर आपकी एंट्री हट जाती है।'],
    ['श्श्श…', 'तोहफ़े हिलाने के लिए ही होते हैं। 🎁']]],
  fil: ['FAQ at privacy', 'Mag-report ng problema', [
    ['Paano maglaro ng pinto?', 'Buksan ang pinto ngayong araw at tingnan ang card mo. Kapag lumabas ang parirala sa card mo sa chat, voice captions o emoji riddle, mabilis na i-tap ang square na iyon. Habang mas mabilis, mas maraming puntos; ang maling tap ay bawas 10. Ang buong linya ay bingo!'],
    ['Bakit naka-lock ang pinto?', 'May isang pinto kada araw, at bumubukas ito sa hatinggabi sa bansa ng kalendaryo mo. I-tap ang naka-lock na pinto para makakuha ng hint kung ano ang nasa loob.'],
    ['Paano gumagana ang puntos?', 'May puntos para sa bilis, +150 sa bingo, +100 sa buong card, +100 sa golden star, +100 sa paglalaro mismo sa araw na iyon, at bonus sa daily streak. Ang unang laro lang ng bawat pinto ang bibilangin; practice na ang ulit.'],
    ['Mga team at live round', 'Gumawa ng team o sumali gamit ang link o code. Bawat isa ay naglalaro ng sarili nilang pinto at iisa ang leaderboard. Sa live round, sabay-sabay ninyong nilalaro ang parehong pinto. Dapat kakaiba ang pangalan sa loob ng team.'],
    ['Mga paalala', 'Ang 🔔 bell ay magpapadala ng isang notification kapag may bagong pinto, wala nang iba. Puwede mo itong i-off anumang oras. Sa iPhone, idagdag muna ang site sa Home Screen.'],
    ['Mabait o pasaway?', 'Bonus game na magbubukas pagkatapos mong laruin ang pinto ngayong araw. Laruin ito kahit ilang beses.'],
    ['May mukhang sira', 'Isara nang buo ang app o tab at buksan ulit, dahil nilo-load ang mga update sa bagong simula. Sira pa rin? Gamitin ang “🐞 Mag-report ng problema” sa ibaba.'],
    ['Privacy', 'Walang account, walang email, walang cookies, walang ads. Ang itinatabi lang namin ay ang kailangan ng laro: random na anonymous ID, ang nickname na pinili mo, ang team at puntos mo, at, kung i-on mo lang ang reminders, isang notification token. Ang settings at solo scores ay nasa phone mo lang. Anonymous na binibilang ang mga bisita gamit ang GoatCounter (walang cookies, walang personal data). Ang bug reports ay may laman lang na mensahe mo, ang page, wika mo at pangalan ng browser, at inaayos gamit ang Gemini AI ng Google, kaya huwag maglagay ng pangalan o contact details. Nag-e-expire ang mga team pagkatapos ng season; kapag umalis ka sa team, buburahin ang entry mo.'],
    ['Psst…', 'Ang mga regalo ay para kalugin. 🎁']]],
  nl: ['FAQ & privacy', 'Probleem melden', [
    ['Hoe speel ik een deurtje?', 'Open het deurtje van vandaag en kijk naar je kaart. Zie je een zin van je kaart in de chat, de ondertiteling van de stem of de emoji-raadsel, tik dan snel op dat vakje. Hoe sneller, hoe meer punten; een foute tik kost 10. Een volle rij is bingo!'],
    ['Waarom zit een deurtje op slot?', 'Er is één deurtje per dag, en het gaat open om middernacht in het land van je kalender. Tik op een deurtje dat op slot zit voor een hint over wat erin zit.'],
    ['Hoe werken de punten?', 'Je krijgt punten voor snelheid, +150 voor bingo, +100 voor een volle kaart, +100 voor de gouden ster, +100 voor spelen op de dag zelf en een bonus voor je dagelijkse reeks. Alleen je eerste ronde van een deurtje telt; opnieuw spelen is oefenen.'],
    ['Teams en live rondes', 'Maak een team of doe mee met een link of code. Iedereen speelt zijn eigen deurtjes en jullie delen een ranglijst. In een live ronde spelen jullie hetzelfde deurtje op hetzelfde moment. Namen moeten uniek zijn binnen een team.'],
    ['Herinneringen', 'De 🔔 stuurt één melding als er een nieuw deurtje opengaat, verder niets. Je zet hem altijd uit via de bel. Op iPhone voeg je de site eerst toe aan je beginscherm.'],
    ['Braaf of stout?', 'Een bonusspel dat opengaat zodra je het deurtje van vandaag hebt gespeeld. Speel het zo vaak je wilt.'],
    ['Er lijkt iets stuk', 'Sluit de app of tab helemaal af en open hem opnieuw, want updates laden bij een verse start. Nog steeds stuk? Gebruik hieronder “🐞 Probleem melden”.'],
    ['Privacy', 'Geen account, geen e-mail, geen cookies, geen advertenties. We bewaren alleen wat het spel nodig heeft: een willekeurig anoniem ID, je gekozen bijnaam, je team en scores en, alleen als je herinneringen aanzet, een meldingstoken. Instellingen en soloscores blijven op je telefoon. Bezoeken worden anoniem geteld met GoatCounter (geen cookies, geen persoonsgegevens). Probleemmeldingen bevatten alleen je bericht, de pagina, je taal en je browsernaam en worden gesorteerd met Googles Gemini-AI, dus zet er geen namen of contactgegevens in. Teams verlopen na het seizoen; een team verlaten wist je gegevens.'],
    ['Psst…', 'Cadeautjes zijn om te schudden. 🎁']]],
};
TXT['nl-BE'] = TXT.nl;
const get = (lang = localStorage.getItem('bingoSiteLang') || document.documentElement.lang || 'en') =>
  TXT[lang] || TXT[String(lang).split('-')[0]] || TXT.en;
export const faqLabel = lang => '❓ ' + get(lang)[0];

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function openFaq() {
  const lang = localStorage.getItem('bingoSiteLang') || document.documentElement.lang || 'en';
  const [title, rep, items] = get(lang);
  let el = document.getElementById('faqSheet');
  if (!el) {
    const css = document.createElement('style');
    css.textContent = `#faqSheet{position:fixed;inset:0;background:#0d1f3666;display:none;align-items:flex-end;justify-content:center;z-index:95}#faqSheet.show{display:flex}
#faqSheet .fq{width:min(520px,100%);max-height:88dvh;overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;background:#fff;color:#132433;border-radius:22px 22px 0 0;padding:14px 20px max(20px,env(safe-area-inset-bottom));animation:fqUp .25s ease-out;text-align:start}
#faqSheet h2{margin:0 0 10px;font-size:20px;text-align:center}#faqSheet details{border-top:1px solid #e1e8ef;padding:10px 0}#faqSheet summary{cursor:pointer;font-weight:700;font-size:15px;list-style-position:inside}
#faqSheet details p{margin:8px 0 2px;font-size:14px;line-height:1.5;color:#33465a}#faqSheet .fq-row{display:flex;gap:8px;justify-content:center;margin-top:12px;border-top:1px solid #e1e8ef;padding-top:14px}
#faqSheet .fq-row button{padding:9px 14px;border-radius:12px;border:1px solid #c9d3de;background:#f3f6f9;font:inherit;font-size:14px;font-weight:600;color:#132433;cursor:pointer}
@keyframes fqUp{from{transform:translateY(100%)}}@media (prefers-reduced-motion:reduce){#faqSheet .fq{animation:none}}`;
    document.head.appendChild(css);
    el = document.createElement('div'); el.id = 'faqSheet'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    document.body.appendChild(el);
    el.addEventListener('click', e => { if (e.target === el) el.classList.remove('show'); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') el.classList.remove('show'); });
  }
  el.dir = /^(ar|he|fa|ur)/.test(lang) ? 'rtl' : 'ltr';
  el.innerHTML = `<div class="fq"><h2>❓ ${esc(title)}</h2>${items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}<div class="fq-row"><button type="button" class="rp">🐞 ${esc(rep)}</button><button type="button" class="x">✕</button></div></div>`;
  el.querySelector('.x').onclick = () => el.classList.remove('show');
  el.querySelector('.rp').onclick = () => { el.classList.remove('show'); openReport({ where: location.pathname + ' faq' }); };
  el.classList.add('show');
}
