import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useEffectOnce, useLocalStorage } from "react-use";
import { deleteContact, getContacts } from "../../lib/api/ContactApi";
import { alertConfirm, alertError, alertSuccess } from "../../lib/alert";
import ContactCard from "../../ui/Contact/ContactCard";
import CreateNewContactCard from "../../ui/Contact/CreateNewContactCard";
import SearchForm from "../../ui/Contact/SearchForm";
import Pagination from "../../ui/Contact/Pagination";

export default function ContactList() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [contacts, setContacts] = useState([]);
    const [reload, setReload] = useState(false);
    const [token, _] = useLocalStorage("token", "");

    //Toggle search form animation
    useEffectOnce(() => {
        const toggleButton = document.getElementById("toggleSearchForm");
        const searchFormContent = document.getElementById("searchFormContent");
        const toggleIcon = document.getElementById("toggleSearchIcon");

        // Add transition for smooth animation
        searchFormContent.style.transition = "max-height 0.3s ease-in-out, opacity 0.3s ease-in-out, margin 0.3s ease-in-out";
        searchFormContent.style.overflow = "hidden";
        searchFormContent.style.maxHeight = "0px";
        searchFormContent.style.opacity = "0";
        searchFormContent.style.marginTop = "0";

        function toggleSearchForm() {
            if (searchFormContent.style.maxHeight !== "0px") {
                // Hide the form
                searchFormContent.style.maxHeight = "0px";
                searchFormContent.style.opacity = "0";
                searchFormContent.style.marginTop = "0";
                toggleIcon.classList.remove("fa-chevron-up");
                toggleIcon.classList.add("fa-chevron-down");
            } else {
                // Show the form
                searchFormContent.style.maxHeight = searchFormContent.scrollHeight + "px";
                searchFormContent.style.opacity = "1";
                searchFormContent.style.marginTop = "1rem";
                toggleIcon.classList.remove("fa-chevron-down");
                toggleIcon.classList.add("fa-chevron-up");
            }
        }

        toggleButton.addEventListener("click", toggleSearchForm);

        return () => {
            toggleButton.removeEventListener("click", toggleSearchForm);
        };
    });

    async function fetchContacts() {
        const response = await getContacts(token, { name, email, phone, page });
        const responseBody = await response.json();

        if (response.status === 200) {
            setContacts(responseBody.data);
            setTotalPages(responseBody.paging.total_page);
        } else {
            await alertError(responseBody.error);
        }
    }

    function handleSearchForm(e) {
        e.preventDefault();
        setPage(1);
        fetchContacts();
    }

    async function handlePageChange(newPage) {
        setPage(newPage);
        setReload(!reload);
    }

    async function handleDeleteContact(id) {
        const { isConfirmed } = await alertConfirm("Are you sure?");
        if (isConfirmed) {
            const response = await deleteContact(token, id);
            const responseBody = response.json();

            if (response.status === 200) {
                await alertSuccess("Contact deleted.");
                setReload(!reload);
            } else {
                alertError(responseBody.errors);
            }
        } else {
            return;
        }
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchContacts();
    }, [reload]);

    return (
        <div>
            <div className="flex items-center mb-6">
                <i className="fas fa-users text-blue-400 text-2xl mr-3" />
                <h1 className="text-2xl font-bold text-white">My Contacts</h1>
            </div>

            {/* Search form */}
            <SearchForm name={name} setName={setName} email={email} setEmail={setEmail} phone={phone} setPhone={setPhone} handleSearchForm={handleSearchForm} />

            {/* Contact cards grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Create New Contact Card */}
                <CreateNewContactCard />

                {/* Contact Card  */}
                {contacts.map((contact) => (
                    <ContactCard key={contact.id} firstName={contact.first_name} lastName={contact.last_name} email={contact.email} phone={contact.phone} handleDeleteContact={handleDeleteContact} />
                ))}
            </div>
            {/* Pagination */}
            <Pagination page={page} totalPages={totalPages} handlePageChange={handlePageChange} />
        </div>
    );
}
