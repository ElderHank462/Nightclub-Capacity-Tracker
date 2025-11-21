export default function ClubButton({clubId, clubName}) {
    return (
        <div class="club-radio-button">
            <input type="radio" id={clubId} name="club" value={clubName} />
            <label for={clubId}>{clubName}</label>
        </div>
    );
}